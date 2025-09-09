import mongoose from "mongoose";

const addressSchema= new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    
    houseNo: {
        type: String,
        required: true
    },
    area: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    city:{
        type: String,
        required: true
    },
    pincode:{
        type: String,
        required: true
    }
});

export const Address= mongoose.model("Address", addressSchema);