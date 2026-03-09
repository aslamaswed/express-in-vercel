import argon2 from "argon2";
import Hashed from "../models/hashed.model.js";

export const hashed = async(req,res)=>{
 try {
   const { password } = req.body;
   const hashedPassword = await argon2.hash(password);

console.log('controller ok')

   const encriptedPassword = await Hashed.create({ userPassword: password, hashedPassword });

   if (!encriptedPassword){
     return res.status(400).json({
       message: 'not Found Error Password can not be Encripted ',
       success: false
     })
   }

   return res.status(201).json({message:'Password Successfully Encripted',
    success:true,
     encriptedPassword
   })

 } catch (error) {
   return res.status(500).json({
     message: 'Password can not be Encripted Internal Server Error',
     success: false
   })
 }

}