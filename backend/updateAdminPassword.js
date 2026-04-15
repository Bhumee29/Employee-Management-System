import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import Admin from './models/Admin.js';

const updateAdminPassword = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/employeems');
        console.log("Connected to MongoDB");

        const admin = await Admin.findOne({ email: 'admin@example.com' });
        if (admin) {
            const hashedPassword = await bcrypt.hash('admin123', 10);
            admin.password = hashedPassword;
            await admin.save();
            console.log("Admin password updated to hashed");
        } else {
            console.log("Admin not found");
        }

        mongoose.connection.close();
    } catch (err) {
        console.log("Error:", err);
    }
};

updateAdminPassword();
