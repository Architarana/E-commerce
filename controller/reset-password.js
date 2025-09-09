import fs from 'fs/promises';
import path from  'path';
import { fileURLToPath } from 'url';

import bcrypt from 'bcryptjs';
import { User } from '../model/User.js';

const __filename= fileURLToPath(import.meta.url);
const __dirname=path.dirname(__filename);

export const getresetpage= async(req,res)=>{
    const {token}= req.params;

    try{
        const user=await User.findOne({resetToken: token});
        if(!user){
            return res.send("Invalid link");
        }
         res.render("reset-password",{token});
    }catch(err){
        console.error(err);
       return  res.status(500).json({message: "server error"});
    }
};

export const handleresetpassword= async(req,res)=>{
    const {Token, NewPassword}= req.body;

    if(!Token || !NewPassword){
        return res.status(400).json({message: "Invalid email"});
    }

    try{
        const user= await User.findOne({resetToken: Token});
        if(!user){
            return res.status(400).json({message: "invalid token"});
        }

        const hashedNewPassword= await bcrypt.hash(NewPassword, 10);

            user.NewPassword = hashedNewPassword;
            user.Password = hashedNewPassword;
            user.resetToken = undefined;

        await user.save();
        res.json({message: "password reset successfully "});
    }catch(err){
        console.error(err);
    res.status(500).json({ message: "Server error" });
    }
};