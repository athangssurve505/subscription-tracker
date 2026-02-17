import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import mongoose from "mongoose";
import User from "../models/user.model.js";
import { JWT_EXPIRY, JWT_SECRET } from "../config/env.js";

export const createUser = async (req, res, next) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { name, email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      const error = new Error("User already Exists!!!");
      error.statusCode = 409;
      throw error;
    }

    // Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create(
      [{ name, email, password: hashedPassword }],
      { session },
    );

    const token = jwt.sign({ userId: user[0]._id }, JWT_SECRET, {
      expiresIn: JWT_EXPIRY,
    });

    await session.commitTransaction();
    session.endSession();


    res.status(201).json({
      success: true,
      message: "User Created !!",
      data: {
        token,
        user,
      },
    });
  } catch (err) {
    await session.abortTransaction();
    await session.endSession();
    next(err);
  }};


export const login = async (req, res, next) => {

  try{

    const {email , password} = req.body;
  
    const userExists = await User.findOne({email});
  
    if(!userExists){
      const error = new Error("User does not exist!!");
      error.statusCode = 404;
      throw error;
    }
  
    const isPasswordValid = await bcrypt.compare(password,userExists.password);
  
    if(!isPasswordValid){
      const error = new Error("Invalid Password!!");
      error.statusCode = 401;
      throw error;
    }
     const token = jwt.sign({ userId: userExists._id }, JWT_SECRET, {
        expiresIn: JWT_EXPIRY
      });
  
    res.status(200).json({
      success:true,
      message:"Logged in Sucessfully",
      data:{
        token, 
        userExists
      }
    })

  }
  catch(err){
    next(err);
  }

};

export const logout = async (req, res, next) => {};
