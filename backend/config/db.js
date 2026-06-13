import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/test");
        console.log("mongodb connect success");
    } catch (error) {
        console.log("connect failed", error);
    }
};
export default connectDB