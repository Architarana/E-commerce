import { Personal } from "../model/Personal.js";

export const saveData= async (req,res)=>{
    try{
        const {firstName, lastName, phone, email, gender}= req.body;
        const userId= req.session.userId;

        if(!userId){
            return res.status(401).json({success: false, message: "login required"});
        }

        const newData= new Personal({
          userId,
          firstName,
          lastName,
          phone,
          email,
          gender
        });
        
        await newData.save();
        res.json({success: true, message: "Data saved successfully", data: newData});
    }
    catch(err){
        console.error(err);
        res.status(500).json({success: false, message: "Error in saving data"});
    }
};

export const chechPersonalDetails= async(req,res)=>{
    try{
        const personal= await Personal.findOne({userId: req.session.userId});
        res.json({ saved: !!personal});
    }
    catch(err){
        console.error(err);
        res.json({saved: false});
    }
};
