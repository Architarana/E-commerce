export const isAuthenticated=(req,res, next)=>{
    if(req.session && req.session.userId){
        return next();
    }
    return res.redirect("/login");
}

export const isAdmin = (req,res, next)=>{
    if(req.session && req.session.userId && req.session.role==="admin"){
        return next();
    }
 return res.status(403).send("Access denied. Admins only.");
};