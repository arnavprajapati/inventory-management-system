import Supplier from '../models/Supplier.js';

const addSupplier = async (req, res) => {
    try {
        const { name, itemSupplied, email, phone, address } = req.body;
        const existingSupplier = await Supplier.findOne({ name });
        if (existingSupplier) {
            return res.status(200).json({
                success: false,
                message: 'Supplier already exists'
            });
        }

        const newSupplier = new Supplier({
            name,
            itemSupplied,
            email,
            phone,
            address
        });

        await newSupplier.save();

        return res.status(201).json({
            success: true,
            message: 'Supplier added successfully'
        });

    } catch (error) {
        console.error('Error adding supplier:', error);
        return res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};

const getSuppliers = async (req, res) => {
    try {
        const suppliers = await Supplier.find();
        return res.status(200).json({
            success: true,
            suppliers
        });
    } catch (error) {
        console.error('Error fetching suppliers:', error);
        return res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
}


const updateSupplier = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, phone, address, itemSupplied } = req.body;

        const supplier = await Supplier.findById(id);
        if (!supplier) {
            return res.status(404).json({
                success: false,
                message: 'Supplier not found'
            });
        }

        supplier.name = name;
        supplier.itemSupplied = itemSupplied;
        supplier.email = email;
        supplier.phone = phone;
        supplier.address = address;

        await supplier.save();

        return res.status(200).json({
            success: true,
            message: 'Supplier updated successfully'
        });
    } catch (error) {
        console.error('Error updating supplier:', error);
        return res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
}

const deleteSupplier = async (req, res) => {
    try {
        const { id } = req.params;

        const supplier = await Supplier.findById(id);
        if (!supplier) {
            return res.status(404).json({
                success: false,
                message: 'Supplier not found'
            });
        }

        await Supplier.findByIdAndDelete(id);

        return res.status(200).json({
            success: true,
            message: 'Supplier deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting supplier:', error);
        return res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
}

export { addSupplier, getSuppliers, updateSupplier, deleteSupplier } 