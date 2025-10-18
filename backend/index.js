import express from "express";

const port = 3000;
const app = express();


app.get('/',(req,res)=>{
    res.send("Backend running");
})


app.listen(port, ()=>{
    console.log(`app listening on port ${port}`);
})