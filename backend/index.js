import express from "express";
import cors from 'cors'
import connectDB from "./db/connection.js";
import authRoutes from './routes/auth.js';
import categoryRoutes from './routes/category.js';
import supplierRoutes from './routes/supplier.js';
import itemRoutes from './routes/items.js';
import userRoutes from './routes/users.js';
import orderRoutes from './routes/order.js';
import adminOrders from './routes/AdminOrder.js';

const app = express()
const allowedOrigins = [
    process.env.CLIENT_URL,
    'http://localhost:5173',
];

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    credentials: true,
    methods: ['POST', 'GET', 'PUT', 'DELETE', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(express.json())
app.use('/api/auth', authRoutes)
app.use('/api/category', categoryRoutes)
app.use('/api/supplier', supplierRoutes);
app.use('/api/items', itemRoutes);
app.use('/api/users', userRoutes);
app.use("/api/order", orderRoutes);
app.use("/api/admin", adminOrders)

app.listen(process.env.PORT, () => {
    connectDB()
    console.log("Server is running on http://localhost:3000/");
})