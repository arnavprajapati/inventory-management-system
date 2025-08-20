import mongoose from 'mongoose'

const ItemsSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    stock: { type: Number, required: true },
    categoryId: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
    supplierId: { type: mongoose.Schema.Types.ObjectId, ref: "Supplier", required: true },
    createdAt: { type: Date, default: Date.now }
})

const Items = mongoose.model('Items', ItemsSchema)
export default Items