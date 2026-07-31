import mongoose from "mongoose";

const StudentSchema = new mongoose.Schema({
    name:String,
    age:Number,
    city:String,
    image:String,
});

const Student = mongoose.model("Student",StudentSchema);

export default Student;