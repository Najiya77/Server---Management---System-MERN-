import Student from "../models/Student.js";


export const getIndexPage = async(req,res)=>{
        const stud = await Student.find();
        res.render('index',{stud});
}

export const getUpdatePage = async(req,res)=>{
    const id= req.params.id;
    const std = await Student.findById(id);
    res.render("updateStudent",{std});
}

export const updateStudent = async(req,res)=>{
    const id= req.params.id;
    await Student.findByIdAndUpdate(id,(req.body));
    res.redirect('/');
}

export const deleteStudent = async(req,res)=>{
    const id = req.params.id;
    await Student.findByIdAndDelete(id);
    res.redirect("/");
}

export const getAddStudentPage = (req,res)=>{
    res.render('addStudent');
}

export const addStudent = async(req,res)=>{
    await Student.create({
        name:req.body.name,
        age:req.body.age,
        city:req.body.city,
        image:req.file.filename,
    });
    console.log(req.file);
    res.redirect('/');
}
