import Supplior from '../models/Supplier.js';
import Category from '../models/Category.js';

const getItems = async (req, res) => {
    try {
        const suppliers = await Supplior.find();
        const categories = await Category.find();
        return res.status(200).json({
            success: true,
            suppliers,
            categories
        });
    } catch (error) {
        console.error('Error fetching suppliers:', error);
        return res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
}

export { getItems };