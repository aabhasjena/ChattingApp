import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import userRoute from "./routes/user.route.js";
const app = express();
dotenv.config();

const PORT = process.env.PORT || 5000;
const URI = process.env.MONGODB_URI;

try{
  mongoose.connect(URI).then(console.log("MongoDb connected"));
}catch (error){
    console.log(error);
}

app.get('/',(req,res)=>{
    res.send("Welcome To ChattApp Server");
})

app.use('/user',userRoute);


app.listen(PORT, ()=>{
    console.log(`app listening on port ${PORT}`);
})