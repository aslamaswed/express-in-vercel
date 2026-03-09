import express from "express";
import dotenv  from "dotenv";
import cookieParser from "cookie-parser";
import cors from 'cors';
import connectDb from "../utils/db.js";
import hashedRouter from '../routes/hashed.route.js'
dotenv.config()

const app = express();

app.use(cors());
app.use(cookieParser());
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use("/api/v1", hashedRouter);

let port = process.env.PORT || 7000

app.get('/',(req,res)=>{
  res.send('hello hash')
});

connectDb();

// app.listen(port,()=>{
//   console.log(`server is running on http://localhost:${port}`)
// })

 export default  app;
