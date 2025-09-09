import fs from 'fs/promises';
import path from  'path';
import { fileURLToPath } from 'url';

const __filename= fileURLToPath(import.meta.url);
const __dirname=path.dirname(__filename);


import { Product } from '../model/Product.js';
import { Order } from '../model/Order.js';

export const getadminpage= async(req,res)=>{
try{
    const products= await Product.find();
    const orders= [];
    res.render("admin", {products, orders});
}
catch(err){
    console.error(err);
    res.send("Server error");
}
};



