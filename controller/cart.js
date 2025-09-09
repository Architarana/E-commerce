import { Cart } from '../model/Cart.js';

export const getcartpage = async (req, res) => {
  try {
    const userId = req.session.userId;
    let cartItems = [];

    if (userId) {
      const cart = await Cart.findOne({ userId });
      cartItems = cart ? cart.items : [];
    }

    res.render("cart", { cartItems });
  } catch (err) {
    console.error(err);
    res.status(500).send("error loading cart");
  }
};

export const addtocart = async (req, res) => {
  const { id, name, price, image } = req.body;
  const userId = req.session.userId;

  if (!userId) {
    return res.status(401).json({ success: false, message: "User not logged in" });
  }

  try {
    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = new Cart({
        userId,
        items: [{ id, name, price, image, qty: 1 }]
      });
    } else {
      const itemIndex = cart.items.findIndex(item => item.id === id);
      if (itemIndex > -1) {
        cart.items[itemIndex].qty += 1;
      } else {
        cart.items.push({ id, name, price, image, qty: 1 });
      }
    }

    await cart.save();

    const cartCount = cart.items.reduce((acc, item) => acc + item.qty, 0);
    res.json({ success: true, cartCount });

  } catch (err) {
    console.error("Add to cart error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getcartcount= async(req,res)=>{
  try{
    const userId= req.session.userId;
    if(!userId){
      return res.json({ cartCount: 0});
    }
    const cart= await Cart.findOne({ userId});
    const cartCount= cart
    ? cart.items.reduce((acc, item)=>  acc + item.qty, 0) : 0;
    res.json({cartCount});
  }
  catch(err){
    console.error("cart count error", err);
    res.status(500).json({ cartCount: 0});
  }
};

export const deleteCartitem= async(req, res)=>{
  try{
    const userId=req.session.userId;
    const productId= req.params.id;

    if(!userId){
      return res.status(401).json({success: false, message: "unauthorized"});
    }
    const cart= await Cart.findOne({ userId});

    if(!cart){
      return res.status(404).json({success: false, message: "cart not found"});
    }

    cart.items= cart.items.filter(item =>String(item.id) !== String(productId));

    await cart.save();
    const cartCount= cart.items.reduce((acc, item)=> acc+ item.qty, 0);

    res.json({success: true, message: "item removed", cartCount});
  }
  catch(err){
    console.error("delete error", err);
    res.status(500).json({success: false, message:"server errror"});
  }
};

export const updateCartitem= async(req,res)=>{
  try{
    const userId= req.session.userId;
    const productId= req.params.id;
    const {qty}= req.body;

    let cart= await Cart.findOne({userId});
    
    if(!cart)
      return res.status(404).json({message: "cart not found"});
    
    let item= cart.items.find(i => i.id === productId);
    if(item){
      item.qty= qty;
      await cart.save();
      return res.json({ success : true});
    }
    res.status(404).json({message : "item not found"});
  }
  catch(err){
    console.error(err);
    res.status(500).json({error: "server error"});
  }
};
