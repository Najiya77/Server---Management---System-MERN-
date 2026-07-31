import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import sendEmail from "../utils/sendEmail.js";
import crypto from "crypto";

export const getSignupPage = (req,res)=>{
    res.render('signup')
}

export const SignUpUser = async(req,res)=>{
try {
    const hashedPassword = await bcrypt.hash(req.body.password,Number(process.env.SALT_ROUNDS));
    await User.create({
        email:req.body.email,
        role:req.body.role,
        password:hashedPassword
    });
    await sendEmail(
        req.body.email,
        `welcome to Student Management`,
        "Your Account has been created Succesfully",
    );
    res.redirect('/login');
} catch (error) {
    return res.send("Error : "+error);
}
}

export const getLoginPage = (req,res)=>{
    res.render('login')
}

export const LoginUser = async(req,res)=>{
    try {
    const user = await User.findOne({email:req.body.email});
    const isMatch = await bcrypt.compare(req.body.password,user.password);
    if(!isMatch){
        return res.status(401).send("Incorrect Password");
    }
    req.session.user=user;
    // const token = jwt.sign(
    //     {
    //         id:user._id,
    //         email:user.email,
    //         role:user.role,
    //     },process.env.JWT_SECRET,
    //     {
    //         expiresIn:process.env.JWT_EXPIRES_IN,
    //     }
    // );
    // res.json({
    //     token:token
    // })
    res.redirect('/');
    } catch (error) {
        return res.redirect('/signup');
    }
}

export const logoutUser = (req,res)=>{
    req.session.destroy((err)=>{
        if(err){
            return res.redirect("/")
        }
        res.redirect("/login");
    })
}

export const getSendOTPPage = (req,res)=>{
    res.render('sendOTP');
}

export const sendOTP = async(req,res)=>{
    const user = await User.findOne({email:req.body.email});
    if(!user){
        res.send("User Not Found");
        return;
    }
    const otp = Math.floor(Math.random()*900000+100000);

    user.otp = otp;
    user.otpExpiry = Date.now()+(1000*60*3);

   await user.save();

   await sendEmail(
    req.body.email,
    "OTP Account Verification",
    `Your Account Verification OTP is ${otp}. It Expires in 3 Minutes`
   );
   req.session.email = req.body.email;
   res.redirect('/verifyOTP');
}

export const getVerifyOTPPage = (req,res)=>{
    res.render("verifyOTP")
}

export const verifyOTP = async(req,res)=>{
    const user = await User.findOne({email:req.session.email});
    if(!user){
        res.send("User Not Found");
        return;
    }
    if(req.body.otp!=user.otp){
        res.send("Invalid OTP");
        return;
    }
    if(Date.now()>user.otpExpiry){
        res.send("OTP Expired");
        return;
    }

    user.otp = undefined;
    user.otpExpiry = undefined;
    req.session.email=undefined;

    await user.save();
    res.send("OTP Verified Succesfully")
}

export const getForgotPasswordPage = (req,res)=>{
    res.render('forgotPassword');
}

export const forgotPassword = async (req,res)=>{
    try {
        const user = await User.findOne({email:req.body.email});
    if(!user){
        return res.send("User Not Found");
    }
    const token = crypto.randomBytes(32).toString("hex");

    user.resetToken = token;
    user.resetTokenExpiry = Date.now()+(1000*60*15);

    await user.save();

    const resetLink = `http://localhost:3000/resetPassword/${token}`;

    await sendEmail(
        req.body.email,
        "Reset Your Password",
        `Your Reset Link is as below. it is valid for 15 minutes \n\n ${resetLink}`,
    );
    res.send("Link send to mail Succesfully")
        } catch (error) {
            console.log("Error : "+error);
        }

}

export const getResetPasswordPage = async(req,res)=>{
    try {
        const user = await User.findOne({resetToken:req.params.token})
        if(!user){
            return res.send("Invalid Reset Link")
        }
        if(Date.now()>user.resetTokenExpiry){
            return res.send("Reset link is Expired")
        }
        res.render("resetPassword",{
            token:req.params.token
        })

    } catch (error) {
        res.send("Error : "+error);
    }
}

export const resetPassword = async(req,res)=>{
    try {
            const user = await User.findOne({resetToken:req.params.token});
    if(!user){
        return res.send("Invalid Reset Link");
    }
    if(Date.now()>user.resetTokenExpiry){
        return res.send("Reset Link Expired");
    }
    if (req.body.password !== req.body.confirmPassword) {
        return res.send("Passwords do not match");
    }
    const hashedPassword = await bcrypt.hash(req.body.password,Number(process.env.SALT_ROUNDS));
    user.password = hashedPassword;

    user.resetToken=undefined;
    user.resetTokenExpiry=undefined;

    await user.save();
    res.redirect('/login');
    } catch (error) {
       res.send("Error : "+error); 
    }

}