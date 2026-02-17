const errorMiddleware = (err,req,res,next)=>{
    try{

        let error = {...err};
        error.message = err.message;
        console.error(err);


        // Mongoose bad object Id
        if(err.name === "CastError"){
            const message = "Resource not found";
            error = new Error(message);
            error.statuCode = 404;
        }

        // Duplicate key
          if(err.name === 11000){
            const message = "Duplicate Field Value Entered";
            error = new Error(message);
            error.statusCode = 400;
        }

        res.status(error.statusCode || 500 ).json({sucess:false, error:error.message || "Server Error"});
    }catch(error){
        next(error)
    }
}

export default errorMiddleware;