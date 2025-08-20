import Supplior from '../models/Supplier.js';
import Category from '../models/Category.js';
import Items from '../models/Items.js';

const getItems = async (req, res) => {
    try {
        const foodItems = await Items.find()
            .populate('categoryId')
            .populate('supplierId');
        const suppliers = await Supplior.find();
        const categories = await Category.find();
        return res.status(200).json({
            success: true,
            message: 'Items fetched successfully',
            foodItems,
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

const addItems = async (req, res) => {
    try {
        const { name, description, price, stock, categoryId, supplierId } = req.body;
        const existingItems = await Items.findOne({ name: name.trim() });
        if (existingItems) {
            return res.status(200).json({
                success: false,
                message: 'Items already exists'
            });
        }

        const newItems = new Items({
            name,
            description,
            price,
            stock,
            categoryId,
            supplierId
        });

        await newItems.save();

        return res.status(201).json({
            success: true,
            message: 'Items added successfully'
        });

    } catch (error) {
        console.error('Error adding Items:', error);
        return res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
}

const updateItems = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, price, stock, categoryId, supplierId } = req.body;

        const items = await Items.findById(id);
        if (!items) {
            return res.status(404).json({
                success: false,
                message: 'items not found'
            });
        }

        items.name = name;
        items.description = description;
        items.price = price;
        items.stock = stock;
        items.categoryId = categoryId;
        items.supplierId = supplierId;

        await items.save();

        return res.status(200).json({
            success: true,
            message: 'Items updated successfully'
        });
    } catch (error) {
        console.error('Error updating items:', error);
        return res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
}

const deleteItems = async (req, res) => {
    try {
        const { id } = req.params;

        const items = await Items.findById(id);
        if (!items) {
            return res.status(404).json({
                success: false,
                message: 'Item not found'
            });
        }

        await Items.findByIdAndDelete(id);

        return res.status(200).json({
            success: true,
            message: 'Item deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting items:', error);
        return res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
}

export { getItems, addItems, deleteItems, updateItems };