import mongoose, { Schema } from "mongoose";

const userModel = new mongoose.Schema( {
  name: {
    type: String,
    required: [true, "Name is required"],
    minLength: 2,
    maxLenghth: 30,
    trim: true,
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    trim: true,
    unique: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: [true, "Password is required"],
    minLength: 6,
    maxLenghth: 25,
  },
},{timestamps:true});

const User = mongoose.model("User",userModel);

export default User;