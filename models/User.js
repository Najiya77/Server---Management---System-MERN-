import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    email:{
        type:String,
        unique:true,
        required:true
    },
    role:{
        type:String,
        required:true,
        enum:["admin","student"]
    },
    password:{
        type:String,
        required:true,
        minlength:8
    },
    otp:{
        type:String
    },
    otpExpiry:{
        type:Date
    },
    resetToken:{
        type:String
    },
    resetTokenExpiry:{
        type:Date
    }
});

const User = mongoose.model("User",UserSchema);

export default User;