import express from "express";
import methodOverride from "method-override";
import mongoose from "mongoose";
import studentRouter from "./routes/StudentRoutes.js";
import userRouter from "./routes/UserRoutes.js";
import session from "express-session";
import multer from "multer";
import dotenv from "dotenv";

dotenv.config();
const app = express();

mongoose.connect(process.env.MONGO_URI);

app.set('view engine',"ejs");

app.use(express.urlencoded({extended:true}));
app.use(express.static('public'));
app.use("/uploads",express.static("uploads"));
app.use(methodOverride("_method"));
app.use(session({
   secret:"mysecretkey",
   resave:false,
   saveUninitialized:false 
}));


app.use(studentRouter);
app.use(userRouter);


app.listen(process.env.PORT,()=>{
    console.log("PORT is listening on 3000");
});



