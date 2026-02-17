import express, { urlencoded } from "express";
import  {PORT} from "./config/env.js"
import userRouter from "./routes/user.routes.js";
import authRouter from "./routes/auth.routes.js";
import subscriptionRouter from "./routes/subscription.routes.js";
import connectToDatabase from "./database/mongodb.js";
import errorMiddleware from "./middlewares/error.middleware.js";
import limiter from "./middlewares/ratelimiter.middleware.js";




const app = express();

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(limiter)

app.use('/api/v1/users', userRouter);
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/subscriptions', subscriptionRouter);
app.use(errorMiddleware)


app.get("/" , (req,res)=>{
    res.send("<h1>Server is Running</h1>")
})

app.listen(PORT,async()=>{
    console.log(`Server running on http://localhost:${PORT}`)
    await connectToDatabase();
})