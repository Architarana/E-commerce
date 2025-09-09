import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    Username:{
        type: String,
        required: true,
        trim: true
    },
    Email:{
        type: String,
        required: true,
        unique: true,
    },
    Password:{
        type: String,
        required: true
    },
    Role:{
        type: String,
       enum: ["admin", "customer"], 
       default: "customer"
    },
    resetToken:{
        type: String
    },
    tokenCreatedAT:{
        type: String
    },
    NewPassword:{
        type:String
    },
    HashedPassword:{
        type: String,
        required: true
    }
})
export const User= mongoose.model('User', userSchema);