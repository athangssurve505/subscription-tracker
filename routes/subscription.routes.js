import { Router } from "express";
import { createSubscriptions ,getAllSubcriptions , getAllSubcriptionsBasedOnId } from "../controllers/subscription.controller.js";
import { authorize } from "../middlewares/auth.middleware.js";


const subscriptionRouter = Router();

subscriptionRouter.use(authorize);


subscriptionRouter.get("/",authorize,getAllSubcriptions);

subscriptionRouter.post("/",authorize,createSubscriptions);

subscriptionRouter.get("/:id",getAllSubcriptionsBasedOnId);

subscriptionRouter.put("/:id",(req,res)=>{res.send("Update Subscription ")});

subscriptionRouter.delete("/:id",(req,res)=>{res.send("Delete Subscription ")});

subscriptionRouter.put("/:id/cancel",(req,res)=>{res.send("Cancel Subscription ")});


export default subscriptionRouter;

