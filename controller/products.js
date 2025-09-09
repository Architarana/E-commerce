import fs from 'fs/promises';
import path from  'path';
import { fileURLToPath } from 'url';
import { Cart } from '../model/Cart.js';
import { Product } from '../model/Product.js';

const __filename= fileURLToPath(import.meta.url);
const __dirname=path.dirname(__filename);

export const getproductpage= async(req,res)=>{
    if(!req.session.userId){
        return res.redirect("/login");
    }
    const products= await Product.find();
    res.render("products", { products }); 
   
}

export const Saveproducts= async(req, res)=>{
    try{
        const {id, name, price, stock, weight, image, description, category}= req.body;

        const exists= await Product.findOne({ $or: [{id}, {name}] });
        if(exists){
            return res.status(200).json({message: "Products already exixts"});
        }

        const newProduct = new Product({
             id,
            name, 
            stock,
            price: Number(price),
            weight,
            image,
            description,
            category
        });

        await newProduct.save();
        
        res.redirect("/admin");
    }
    catch(err){
        res.status(500).json({message: "Error saving products", err});
    }
}

export const deleteproducts= async(req,res)=>{
    try{
        const {id}= req.params;
        await Product.findByIdAndDelete(id);
        res.json({success: true, message: "Product delted successfully"});
    }
    catch(err){
        res.status(500).json({success: false, message: "error deleting product", err});
    }
};

export const updateproducts= async(req,res)=>{
    try{
        const{id}= req.params;
        const {name, price, image, stock, weight, description, category}= req.body;
        const updatedProduct = await Product.findByIdAndUpdate(
            id,
            { name, price, image, weight, stock, description, category },
            { new: true }
        );
        res.json({ success: true, message: "Product updated successfully", product: updatedProduct });
    }
    catch(err){
        res.status(500).json({success: false, message: "Error updating products", err});
    }
};
