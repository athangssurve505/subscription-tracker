import { Router } from "express";
import { login, logout, createUser } from "../controllers/auth.controller.js";
const authRouter = Router();


authRouter.post("/sign-in",login);

authRouter.post("/sign-up",createUser);

// authRouter.put("/users/:id",(req,res)=>{res.send("Update user based on id ")});

// authRouter.delete("/users/:id",(req,res)=>{res.send("Delete user based on id ")});

export default authRouter;