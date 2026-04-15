import express from "express";
import jwt from "jsonwebtoken";
import bcrypt from 'bcrypt'
import multer from "multer";
import path from "path";
import Admin from "../models/Admin.js";
import Employee from "../models/Employee.js";
import Category from "../models/Category.js";

const router = express.Router();

router.post("/adminlogin", async (req, res) => {
  try {
    const admin = await Admin.findOne({ email: req.body.email });
    if (admin && await bcrypt.compare(req.body.password, admin.password)) {
      const email = admin.email;
      const token = jwt.sign(
        { role: "admin", email: email, id: admin._id },
        "jwt_secret_key",
        { expiresIn: "1d" }
      );
      res.cookie('token', token)
      return res.json({ loginStatus: true });
    } else {
        return res.json({ loginStatus: false, Error:"wrong email or password" });
    }
  } catch (err) {
    return res.json({ loginStatus: false, Error: "Query error" });
  }
});

router.get('/category', async (req, res) => {
    try {
        const categories = await Category.find();
        return res.json({Status: true, Result: categories})
    } catch (err) {
        return res.json({Status: false, Error: "Query Error"})
    }
})

router.post('/add_category', async (req, res) => {
    try {
        const newCategory = new Category({ name: req.body.category });
        await newCategory.save();
        return res.json({Status: true})
    } catch (err) {
        return res.json({Status: false, Error: "Query Error"})
    }
})

// image upload 
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'Public/Images')
    },
    filename: (req, file, cb) => {
        cb(null, file.fieldname + "_" + Date.now() + path.extname(file.originalname))
    }
})
const upload = multer({
    storage: storage
})
// end imag eupload 

router.post('/add_employee', upload.single('image'), async (req, res) => {
    try {
        const hash = await bcrypt.hash(req.body.password, 10);
        const newEmployee = new Employee({
            name: req.body.name,
            email: req.body.email,
            password: hash,
            address: req.body.address,
            salary: req.body.salary,
            image: req.file.filename,
            category_id: req.body.category_id
        });
        await newEmployee.save();
        return res.json({Status: true})
    } catch (err) {
        return res.json({Status: false, Error: err.message})
    }
})

router.get('/employee', async (req, res) => {
    try {
        const employees = await Employee.find().populate('category_id');
        return res.json({Status: true, Result: employees})
    } catch (err) {
        return res.json({Status: false, Error: "Query Error"})
    }
})

router.get('/employee/:id', async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id).populate('category_id');
        return res.json({Status: true, Result: employee})
    } catch (err) {
        return res.json({Status: false, Error: "Query Error"})
    }
})

router.put('/edit_employee/:id', async (req, res) => {
    try {
        const updatedEmployee = await Employee.findByIdAndUpdate(req.params.id, {
            name: req.body.name,
            email: req.body.email,
            salary: req.body.salary,
            address: req.body.address,
            category_id: req.body.category_id
        }, { new: true });
        return res.json({Status: true, Result: updatedEmployee})
    } catch (err) {
        return res.json({Status: false, Error: "Query Error"})
    }
})

router.delete('/delete_employee/:id', async (req, res) => {
    try {
        await Employee.findByIdAndDelete(req.params.id);
        return res.json({Status: true})
    } catch (err) {
        return res.json({Status: false, Error: "Query Error"})
    }
})

router.get('/admin_count', async (req, res) => {
    try {
        const count = await Admin.countDocuments();
        return res.json({Status: true, Result: [{ admin: count }]})
    } catch (err) {
        return res.json({Status: false, Error: "Query Error"})
    }
})

router.get('/employee_count', async (req, res) => {
    try {
        const count = await Employee.countDocuments();
        return res.json({Status: true, Result: [{ employee: count }]})
    } catch (err) {
        return res.json({Status: false, Error: "Query Error"})
    }
})

router.get('/salary_count', async (req, res) => {
    try {
        const result = await Employee.aggregate([{ $group: { _id: null, totalSalary: { $sum: "$salary" } } }]);
        const totalSalary = result.length > 0 ? result[0].totalSalary : 0;
        return res.json({Status: true, Result: [{ salaryOFEmp: totalSalary }]})
    } catch (err) {
        return res.json({Status: false, Error: "Query Error"})
    }
})

router.get('/admin_records', async (req, res) => {
    try {
        const admins = await Admin.find();
        return res.json({Status: true, Result: admins})
    } catch (err) {
        return res.json({Status: false, Error: "Query Error"})
    }
})

router.put('/edit_admin/:id', async (req, res) => {
    try {
        const updatedAdmin = await Admin.findByIdAndUpdate(req.params.id, {
            email: req.body.email
        }, { new: true });
        return res.json({Status: true, Result: updatedAdmin})
    } catch (err) {
        return res.json({Status: false, Error: "Query Error"})
    }
})

router.delete('/delete_admin/:id', async (req, res) => {
    try {
        await Admin.findByIdAndDelete(req.params.id);
        return res.json({Status: true})
    } catch (err) {
        return res.json({Status: false, Error: "Query Error"})
    }
})

router.get('/logout', (req, res) => {
    res.clearCookie('token')
    return res.json({Status: true})
})

export { router as adminRouter };
