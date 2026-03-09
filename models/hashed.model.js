import mongoose from "mongoose";

const hashedSchema = new mongoose.Schema({
  userPassword:{
    type:String,
    required:true,
    uniqe:true
  },
  hashedPassword:{
    type:String
  }
},
{timestamps:true});

const Hashed = mongoose.model("Hashed",hashedSchema);

export default Hashed;

