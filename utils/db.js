import mongoose from "mongoose";

const connectDb = async()=>{
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('db connection stableshed')
  } catch (error) {
    console.log("db connection can't be stableshed", error.message)
  }
}

export default connectDb;