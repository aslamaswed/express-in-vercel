import mongoose from "mongoose";

const connectDb = async()=>{
  try {
    await mongoose.connect("mongodb+srv://vercel:786422@cluster1.2ydgtuy.mongodb.net/?appName=Cluster1");
    console.log('db connection stableshed')
  } catch (error) {
    console.log("db connection can't be stableshed", error.message)
  }
}

export default connectDb;