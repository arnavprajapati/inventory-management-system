import connectDB from './db/connection.js'
import User from "./models/User.js";
import bcrypt from 'bcrypt'

const register = async () => {
    try {
        await connectDB()
        const hashPassword = await bcrypt.hash('admin', 10)
        const newUser = new User({
            name: 'arnav',
            email: 'admin@gmail.com',
            password: hashPassword,
            address: 'admin address',
            role: 'admin'
        })

        await newUser.save()
        console.log("admin user created successfully");
        process.exit(0);
    }catch(error){
        console.log(error.message);
        process.exit(1);
    }
}

register()