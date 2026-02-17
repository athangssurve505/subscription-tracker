import mongoose from "mongoose";
import { DB_URI , NODE_ENV } from "../config/env.js"


if(!DB_URI){
    throw new Error("Connection string is not valid");
}

const connectToDatabase = async ()=>{
    try{
        await mongoose.connect(DB_URI);
    }
    catch(err){
        console.log("Error connecting  to database :",err.message);
        process.exit(1)
    }
}

export default connectToDatabase;