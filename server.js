import express from 'express';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import  Router  from './router/index.js';
import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import { connect } from 'net';
import session from "express-session";


const __filename=  fileURLToPath(import.meta.url);
const __dirname= path.dirname(__filename);

const app= express();


app.set("view engine", "ejs");
app.set('views',path.join(__dirname,'views'));

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
    secret: "123xyzpqr",
    resave: false,
    saveUninitialized: false,
     cookie: {
    httpOnly: true,
    secure: false,   // local testing ke liye false, production mai true
    maxAge: 1000 * 60 * 60 * 24 
  }
}));
app.use("/uploads", express.static("uploads"));


app.use("/", Router);

function init(){
    const mongoURI= `${process.env.MONGO_URL}/myWebsite`;
    mongoose.connect(mongoURI)
    .then(()=>{console.log('MongoDB Connected')
    const PORT= 3000;
    app.listen(PORT,()=>{
    console.log("server is running");
});
    })
    .catch((err)=> console.error('Mongo connection failed:', err));
}
init();

