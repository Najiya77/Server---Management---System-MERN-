import express from "express";
import { getAddStudentPage, getIndexPage, getUpdatePage, addStudent, updateStudent, deleteStudent } from "../controllers/StudentController.js";
import { isLoggedIn,isAdmin } from "../middlewares/auth.js";
import upload from "../middlewares/upload.js";

const router = express.Router();

router.get('/', isLoggedIn, getIndexPage);

router.get("/updateStudent/:id", isLoggedIn, getUpdatePage);
router.put("/updateStudent/:id", isLoggedIn, updateStudent);

router.delete("/deleteStudent/:id",isLoggedIn, deleteStudent);
router.get("/addStudent", isLoggedIn, getAddStudentPage);
router.post('/addStudent', isLoggedIn,upload.single("photo"), addStudent);

export default router;