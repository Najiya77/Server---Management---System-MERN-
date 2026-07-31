import express from "express";
import { getLoginPage,getSignupPage,LoginUser,SignUpUser,logoutUser,getSendOTPPage,sendOTP,getVerifyOTPPage,verifyOTP,getForgotPasswordPage,forgotPassword,getResetPasswordPage,resetPassword } from "../controllers/UserController.js";
import { isLoggedIn } from "../middlewares/auth.js";

const router =express.Router();

router.get('/signup',getSignupPage);

router.post('/signup',SignUpUser);

router.get('/login',getLoginPage);

router.post('/login',LoginUser);

router.get('/logout',isLoggedIn,logoutUser);

router.get('/sendOTP',getSendOTPPage);

router.post('/sendOTP',sendOTP);

router.get('/verifyOTP',getVerifyOTPPage);

router.post('/verifyOTP',verifyOTP);

router.get("/forgotPassword",getForgotPasswordPage);

router.post('/forgotPassword',forgotPassword);

router.get('/resetPassword/:token',getResetPasswordPage);

router.post('/resetPassword/:token',resetPassword);

export default router;