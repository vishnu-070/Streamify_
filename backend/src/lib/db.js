import mongoose from "mongoose";
import "./env.js";

const MONGO_URI=process.env.MONGO_URI;

export const connectDb=async()=>{
    try{
        if (!MONGO_URI) {
            throw new Error("MONGO_URI is missing. Set it in backend/.env.");
        }
        await mongoose.connect(MONGO_URI);
        console.log("Connected To MongoDB");
    }
    catch(err){
        console.log("Error Connecting To MongoDb: ",err);
        process.exit(1);
    }
}

