import express from 'express';
import path from  'path';
import { fileURLToPath } from 'url';

const __filename= fileURLToPath(import.meta.url);
const __dirname=path.dirname(__filename);

import { getsignuppage, handlesignup} from '../controller/signup.js';
import { getloginpage, handlelogin } from '../controller/login.js';
import { getforgotpage,handleforgotpassword } from '../controller/forgot-password.js';
import { getfirstpage } from '../controller/firstpage.js';
import { getresetpage, handleresetpassword } from '../controller/reset-password.js';
import { getproductpage, Saveproducts, deleteproducts, updateproducts} from '../controller/products.js';
import { isAuthenticated, isAdmin } from '../middleware/auth.js';
import { getcartpage, addtocart } from '../controller/cart.js';
import { getcartcount } from '../controller/cart.js';
import { getorderpage } from '../controller/orders.js';
import { deleteCartitem } from '../controller/cart.js';
import { updateCartitem } from '../controller/cart.js';
import { handleAddress, checkAddress} from '../controller/address.js';
import { saveData, chechPersonalDetails } from '../controller/personal.js';
import { createOrder } from '../controller/orders.js';
import { handlelogout } from '../controller/orders.js';
import { getadminpage} from '../controller/admin.js';

const router= express.Router();

router.get("/firstpage", getfirstpage);
router.get("/signup", getsignuppage);
router.get("/login", getloginpage);
router.get("/forgot-password", getforgotpage);
router.get("/reset-password/:token", getresetpage);
router.get("/products", isAuthenticated, getproductpage);
router.get("/cart", getcartpage);
router.get("/cart-count", getcartcount);
router.delete("/cart-delete/:id", deleteCartitem);
router.put("/cart-update/:id", updateCartitem);
router.get("/orders", getorderpage);
router.get("/check-personal-details", isAuthenticated, chechPersonalDetails);
router.get("/check-address", isAuthenticated, checkAddress);
router.get("/admin", isAdmin, getadminpage);
router.delete("/api/products/:id", isAdmin,  deleteproducts);
router.put("/api/products/:id",isAdmin, updateproducts);


router.get("/check-auth", (req,res)=>{
    if(req.session && req.session.userId){
        return res.json({authenticated : true, user: req.session.user});
    }
    return res.json({authenticated: false});
})


router.post("/signup", handlesignup);
router.post("/login",handlelogin);
router.post("/forgot-password", handleforgotpassword);
router.post("/reset-password/", handleresetpassword);
router.post("/cart-add", addtocart);
router.post("/address", handleAddress);
router.post("/personal-details", saveData);
router.post("/create-order", isAuthenticated, createOrder);
router.post("/logout", handlelogout);
router.post("/api/products",isAdmin, Saveproducts);




export default router;