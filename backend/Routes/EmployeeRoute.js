import express from 'express'
import jwt from "jsonwebtoken";
import bcrypt from 'bcrypt'
import Employee from "../models/Employee.js";
import Category from "../models/Category.js";

const router = express.Router()

const verifyUser = (req, res, next) => {
    const token = req.cookies.token;
    if (!token) {
        return res.json({ Error: "You are not authenticated" });
    } else {
        jwt.verify(token, "jwt_secret_key", (err, decoded) => {
            if (err) {
                return res.json({ Error: "Token is not valid" });
            } else {
                req.id = decoded.id;
                req.role = decoded.role;
                next();
            }
        });
    }
};

router.post("/employee_login", async (req, res) => {
    try {
        const employee = await Employee.findOne({ email: req.body.email });
        if (employee) {
            const response = await bcrypt.compare(req.body.password, employee.password);
            if (response) {
                const email = employee.email;
                const token = jwt.sign(
                    { role: "employee", email: email, id: employee._id },
                    "jwt_secret_key",
                    { expiresIn: "1d" }
                );
                res.cookie('token', token)
                return res.json({ loginStatus: true, id: employee._id });
            } else {
                return res.json({ loginStatus: false, Error: "Wrong Password" });
            }
        } else {
            return res.json({ loginStatus: false, Error: "wrong email or password" });
        }
    } catch (err) {
        return res.json({ loginStatus: false, Error: "Query error" });
    }
});

router.get('/detail/:id', async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id);
        return res.json(employee)
    } catch (err) {
        return res.json({Status: false});
    }
})

router.get('/logout', (req, res) => {
    res.clearCookie('token')
    return res.json({Status: true})
})

router.get('/category', verifyUser, async (req, res) => {
    try {
        const employee = await Employee.findById(req.id).populate('category_id');
        if (!employee) {
            return res.json({Status: false, Error: "Employee not found"})
        }
        const category = employee.category_id;
        return res.json({Status: true, Result: [category]})
    } catch (err) {
        return res.json({Status: false, Error: "Query Error"})
    }
})

export {router as EmployeeRouter}
