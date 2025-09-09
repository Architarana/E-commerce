import fs from 'fs/promises';
import path from  'path';
import { fileURLToPath } from 'url';
import bcrypt from "bcryptjs"; 

import {User} from '../model/User.js';

const __filename= fileURLToPath(import.meta.url);
const __dirname=path.dirname(__filename);

export const getsignuppage= async(req, res)=>{
    res.render('signup');
}

export const handlesignup= async(req,res)=>{
    try{
        const {Username, Email, Password, Role}= req.body;
        if(!Username || !Email || !Password ||!Role){
            return res.status(400).json({message: "ALL fileds Are Required"});
        }

        const email= Email.trim();
        if(/[A-Z]/.test(email)){
            return res.status(400).json({message: "Email must be lowercase"});
        }

        if(!email.includes("@") || !email.includes(".com")){
            return res.status(400).json({message: "Email must contain @ with .com"});
        }

        if(Password.length <6){
            return res.status(400).json({message: "Password must be atleast 6 character"});
        }
        if(Password[0] !== Password[0].toUpperCase()) {
            return res.status(400).json({message: "Password must start with capital letter"});
        }

        if(!/\d/.test(Password)){
    return res.status(400).json({message: "Password must contain atleast one number"});
        }        
         if (!/[!@#$%^&*(),.?":{}|<>]/.test(Password)) {
            return res.status(400).json({ message:"Password must contain a special character"});
         }

        // const uniqueChars= new Set(Password).size;
        // if(uniqueChars< Password.length){
        //     return res.status(400).json({message: "Password must have unique character"});
        // }

        const existingUser= await User.findOne({Email: Email.toLowerCase() });
        if(existingUser){
            return res.status(400).json({message: "User already  Registered"});
        }

    const hashedpassword= await bcrypt.hash(Password, 10);
    const newUser = new User({
      Username,
      Email : email,
      Password : Password,
      HashedPassword: hashedpassword,
      Role
     });
    

    await newUser.save();

   req.session.userId = newUser._id;
   req.session.role= newUser.Role;
    res.status(200).json({ success: true, role: newUser.Role, message: "Signup Successgull"});
}
catch(error){
   console.error("signup error");
   res.status(500).json({message: "something went wrong"});
}
}