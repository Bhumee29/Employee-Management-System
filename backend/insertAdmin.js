import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import Admin from './models/Admin.js';

const insertAdmin = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/employeems');
        console.log("Connected to MongoDB");

        const hashedPassword = await bcrypt.hash('admin123', 10);
        const admin = new Admin({
            email: 'admin@example.com',
            password: hashedPassword
        });

        await admin.save();
        console.log("Admin inserted successfully");

        mongoose.connection.close();
    } catch (err) {
        console.log("Error:", err);
    }
};

insertAdmin();
