import { Address } from "../model/Address.js";

export const handleAddress= async(req, res)=>{
try{
    const{houseNo, area, location , city, pincode}= req.body;
    const userId= req.session.userId;

    if(!userId){
        return res.status(401).json({success: false, message: "Login required"});
    }

    const newAddress= new Address({
        userId,
        houseNo,
        area,
        location,
        city,
        pincode
    });
   
    await newAddress.save();
    
    res.json({success : true, message: "Address saved successfully", address: newAddress});
}
catch(err){
    console.error(err);
    res.status(500).json({success: false, message: "Error Saving Address"});
}
};

export const checkAddress= async(req,res)=>{
    try{
        const address= await Address.findOne({userId: req.session.userId});
        res.json({saved: !!address});
    }
    catch(err){
        console.error(err);
        res.json({saved: false});
    }
}