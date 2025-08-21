import Users from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const getUsers = async (req, res) => {
    try {
        const users = await Users.find().select('name email role address');
        return res.status(200).json({
            success: true,
            message: 'Items fetched successfully',
            users
        });
    } catch (error) {
        console.error('Error fetching suppliers:', error);
        return res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
}

const addUser = async (req, res) => {
    try {
        const { name, email, password, address } = req.body;

        const existingUser = await Users.findOne({ email: email.trim() });
        if (existingUser) {
            return res.status(200).json({
                success: false,
                message: 'User already exists'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        if (!hashedPassword) {
            return res.status(500).json({
                success: false,
                message: 'Error hashing password'
            });
        }

        const newUser = new Users({
            name,
            email,
            password: hashedPassword,
            address,
            role: 'customer'  // default role
        });

        await newUser.save();

        const token = jwt.sign(
            { id: newUser._id },
            process.env.JWT_SECRET,
            { expiresIn: '2d' }
        );

        return res.status(201).json({
            success: true,
            message: 'User added successfully',
            token,
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                role: newUser.role
            }
        });

    } catch (error) {
        console.error('Error adding User:', error);
        return res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
}

const editRoleUser = async (req, res) => {
    try{
        const { id } = req.params;
        const { role } = req.body;

        const user = await Users.findById(id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        user.role = role;
        await user.save();

        return res.status(200).json({
            success: true,
            message: 'User role updated successfully'
        });
    }catch (error) {
        console.error('Error updating user role:', error);
        return res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};

const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        const user = await Users.findById(id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        await Users.findByIdAndDelete(id);

        return res.status(200).json({
            success: true,
            message: 'User deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting user:', error);
        return res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
}

export { getUsers, addUser, editRoleUser, deleteUser };