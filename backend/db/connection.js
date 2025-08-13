import mongoose, { connect, mongo } from "mongoose";

const connectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("connection created successfully");
    }catch(error){
        console.log("connection is failed", error.message);
        process.exit(1)
    }
}

export default connectDB