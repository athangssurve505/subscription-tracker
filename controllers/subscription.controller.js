import Subscription from "../models/subscription.model.js";

export const createSubscriptions = async (req,res,next)=>{
    try{
        const subscription = await Subscription.create({
        ...req.body,
       user: req.user._id
    })

    res.status(201).json({success:true,
        message:"Subcription created Sucessfully !!!",
        data:subscription
    })

    }catch(err){
        next(err);
    }

}

export const getAllSubcriptions = async(req,res,next)=>{
   try{
    // if(req.user._id!== req.params._id){
    //     const error = new Error("You are not the owner of this account");
    //     error.status = 401;
    //     throw error;
    // }

    const allSubs  = await Subscription.find({user:req.user.id})

    res.status(200).json({success:true,
        data:allSubs
    })
   }catch(err){
    next(err)
   }
}

export const getAllSubcriptionsBasedOnId = async(req,res,next)=>{
   try{
    if(req.user.id !== req.params.id){
        const error = new Error("You are not the owner of this account");
        error.status = 401;
        throw error;
    }

    const allSubs  = await Subscription.find({user:req.params.id})

    res.status(200).json({success:true,
        data:allSubs
    })
   }catch(err){
    next(err)
   }
}