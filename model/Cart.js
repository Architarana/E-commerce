import mongoose from "mongoose";

const cartSchema= new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    items:[
        {
            id : { type: String, required: true},
            name: { type: String, required: true},
            price: { type: Number, required: true},
            image:{ type: String},
            qty: {type: Number, default:1}
        }
    ]
});

export const Cart= mongoose.model("Cart", cartSchema);
