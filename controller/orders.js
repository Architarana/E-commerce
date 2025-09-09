import fs from 'fs/promises';
import path from  'path';
import { fileURLToPath } from 'url';

const __filename= fileURLToPath(import.meta.url);
const __dirname=path.dirname(__filename);

import { Order } from '../model/Order.js';
import { Cart } from '../model/Cart.js';


export const getorderpage= async(req,res)=>{
    try{
    const orders= await Order.find({userId: req.session.userId}).sort({createdAt: -1});
    res.render("orders", {orders});
    }
    catch(err){
        console.error(err);
        res.render("orders", {order: [] });
    }
};

export const createOrder= async(req,res)=>{
    try{
        const { paymentMethod, upiId}= req.body;
       
        const cart= await Cart.findOne({userId: req.session.userId});
        const cartItems = cart ? cart.items.map(item => ({
            productID: item.productID,
            quantity: item.quantity,
            price: item.price
        })) : [];

        if(cartItems.length === 0){
            return res.json({success: false, message: "Cart is Empty"});
        }

        const expectedDelivery = new Date();
        expectedDelivery.setDate(expectedDelivery.getDate() + 5);

        const newOrder= new Order({
            userId: req.session.userId,
            items: cartItems,
            paymentMethod,
            paymentStatus: paymentMethod ==="COD" ? "Pending" : "Paid",
            orderStatus: "Processing",
            expectedDelivery,
            upiId: paymentMethod ==="UPI" ? upiId : null,
        });

        await newOrder.save();

        if(cart) await Cart.deleteOne({userId: req.session.userId});

        res.json({success: true, order: newOrder});
    }
    catch(err){
        console.error(err);
        res.json({success: false, message: "Error Placing Order"});
    }
};

export const handlelogout= async(req,res)=>{
    if(req.session){
        req.session.destroy(err=>{
            if(err){
                console.error(err);
                return res.json({success: false});
            }
            res.clearCookie("connect.sid");
            return res.json({success: true});
        });
    }
    else{
        res.json({success: true});
    }
};