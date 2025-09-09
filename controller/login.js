import fs from 'fs/promises';
import path from  'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';

import {User} from '../model/User.js';

const __filename= fileURLToPath(import.meta.url);
const __dirname=path.dirname(__filename);


export const getloginpage= async(req,res)=>{
    res.render("login");
}

export const handlelogin = async (req, res) => {
  try {
    const { Email, Password } = req.body;

    if (!Email || !Password) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const user = await User.findOne({ Email: Email.toLowerCase() });
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    const isMatch = await bcrypt.compare(Password, user.HashedPassword);
    if (!isMatch) return res.status(401).json({ success: false, message: "Invalid password" });

    
    req.session.userId = user._id;
    req.session.role= user.Role;

    res.cookie('userId', user._id.toString(), {
      httpOnly: true,  maxAge: 24 * 60 * 60 * 1000
    });
    res.cookie("role", user.Role,{
       httpOnly: true, maxAge: 24 * 60 * 60 * 1000
    });

  
       return res.status(200).json({
      success: true,
      role: user.Role,
      message: `Welcome ${user.Role === "admin" ? "Admin" : "Customer"}!`
    });

  } catch (err) {
    console.error("login error", err);
    res.status(500).json({ success: false, message: "Something went wrong" });
  }
};
