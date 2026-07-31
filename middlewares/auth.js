// import jwt from "jsonwebtoken";

// export const verifyToken = (req,res,next)=>{
//     const authHeader = req.headers.authorization;
//     if(!authHeader){
//        return res.redirect("/login")
//     }
//     const token= authHeader.split(" ")[1];
//     try {
//         const decoded = jwt.verify(token,process.env.SESSION_SECRET);
//         req.user = decoded;
//         next();
//     } catch (error) {
//         return res.redirect("/");
//     }

// }
export const isLoggedIn = (req,res,next)=>{
    if(!req.session.user){
        return res.redirect('/login');  
    }
    next();

}
export const isAdmin = (req,res,next)=>{
    if(!(req.session.user.role=="admin")){
       return res.redirect("/");
        
    }
    next();
}
