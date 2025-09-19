import connectDB from './db/connection.js';
import User from './models/User.js';
import bcrypt from 'bcrypt';
import 'dotenv/config'; 

const createAdminUser = async (name, email, password, address) => {
    try {
        await connectDB();
        
        const existingAdmin = await User.findOne({ email });
        if (existingAdmin) {
            console.log('Admin user already exists.');
            return;
        }

        const hashPassword = await bcrypt.hash(password, 10);
        
        const newUser = new User({
            name: name,
            email: email,
            password: hashPassword,
            address: address,
            role: 'admin' 
        });

        await newUser.save();
        console.log('Admin user created successfully.');
    } catch (error) {
        console.error('Error creating admin user:', error.message);
        throw error; 
    } finally {
        process.exit();
    }
};

const adminName = process.env.ADMIN_NAME 
const adminEmail = process.env.ADMIN_EMAIL
const adminPassword = process.env.ADMIN_PASSWORD
const adminAddress = process.env.ADMIN_ADDRESS

createAdminUser(adminName, adminEmail, adminPassword, adminAddress)
    .then(() => process.exit(0))
    .catch(() => process.exit(1));