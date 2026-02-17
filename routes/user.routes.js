import { Router } from "express";
import { getAllUsers } from "../controllers/user.controller.js";
import { authorize } from "../middlewares/auth.middleware.js";



const userRouter = Router();


userRouter.get("/",authorize,getAllUsers );   // ✅ CORRECT

userRouter.get("/:id",getAllUsers );         // ✅ CORRECT

// userRouter.post("/logout", logout);       // ✅ CORRECT

userRouter.put("/:id", (req, res) => {
  res.send("Update user based on id");
});

userRouter.delete("/:id", (req, res) => {
  res.send("Delete user based on id");
});

export default userRouter;
