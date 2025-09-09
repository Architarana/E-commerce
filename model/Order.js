import mongoose from "mongoose";

const orderSchema= new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    items: [
        {
            productID: {type: mongoose.Schema.Types.ObjectId, ref: "Product"},
            quantity: Number,
            price: Number,
        }
    ],
    paymentMethod:{
        type: String,
        enum: ["COD", "UPI"],
        required: true
    },
    paymentStatus: {
        type: String,
        default: "Pending"
    },
    orderStatus:{
        type: String,
        default: "Processing"
    },
    expectedDelivery: {
         type: Date
    },
    upiId:{
        type: String
    },
});

export const Order= mongoose.model("Order", orderSchema);