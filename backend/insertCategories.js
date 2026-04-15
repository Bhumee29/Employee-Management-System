import mongoose from 'mongoose';
import Category from './models/Category.js';

const connectDB = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/employeems', {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log("Connected to MongoDB");
    } catch (err) {
        console.log("Connection error:", err);
    }
};

const insertCategories = async () => {
    try {
        const categories = [
            { name: 'IT' },
            { name: 'HR' },
            { name: 'Finance' },
            { name: 'Marketing' },
            { name: 'Operations' }
        ];

        for (const cat of categories) {
            const existingCategory = await Category.findOne({ name: cat.name });
            if (!existingCategory) {
                await Category.create(cat);
                console.log(`Category "${cat.name}" inserted successfully`);
            } else {
                console.log(`Category "${cat.name}" already exists`);
            }
        }
    } catch (err) {
        console.log("Error inserting categories:", err);
    }
};

const run = async () => {
    await connectDB();
    await insertCategories();
    mongoose.connection.close();
};

run();
