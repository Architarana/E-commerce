import fs from 'fs/promises';
import path from  'path';
import { fileURLToPath } from 'url';

import crypto from "crypto";
import nodemailer from 'nodemailer';


import { User } from '../model/User.js';

const __filename= fileURLToPath(import.meta.url);
const __dirname=path.dirname(__filename);


export const getforgotpage= async(req,res)=>{
    res.render("forgot-password");
}

export const handleforgotpassword= async(req,res)=>{
  const {forgotEmail}= req.body;


  if(!forgotEmail){
    return res.status(400).json("Email is required");
  }

    const user= await User.findOne({Email: forgotEmail});
    if (!user) {
      return res.status(404).json({message: "User not found"});
    }

 const token= crypto.randomBytes(20).toString("hex");
  user.resetToken= token;
  user.tokenCreatedAt= Date.now();  
  await user.save();

  
  const resetLink= `http://localhost:3000/reset-password/${token}`;

  const transporter= nodemailer.createTransport({
    service: "gmail",
    auth:{
          user: "architarana03@gmail.com",
         pass: "oinz yrje gzlh lpdb"
    }
  });

  try{
    await transporter.sendMail({
        from:"architarana03@gmail.com",
        to: forgotEmail,
        subject: "Password Reset",
        text: `click the link to reset your password: ${resetLink}`
    });

    return res.status(200).json({message:"Reset link send to your email"});
  } catch(err){
    console.error("Email send error", err);
    res.status(500).send("Failed to send reset email");
  }
}