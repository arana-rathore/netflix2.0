// step-1
// const express=require("express");
import express  from "express"
import dotenv from "dotenv";
import databaseConnection from "./utils/database.js";
import cookieParser from "cookie-parser";
import userRoute from  "./routes/userRoute.js"
import cors from "cors"

dotenv.config({
    // path:".env"
})

databaseConnection()
const app=express();
// middleware
app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.use(cookieParser())

const corsOptions={
    origin:"http://localhost:3000",
    credentials:true
}
app.use(cors(corsOptions))



// http://localhost:8080/
// app.get('/',(req,res)=>{
//     res.status(200).json({
//         message:"this is coming from backend",
//         success:true
//     })
// })

// api
app.use("/api/v1/user", userRoute)
// http://localhost:8080/api /v1/user/register
app.listen(process.env.PORT,()=>{
    console.log(`server listen at ${process.env.PORT}`)
})