import bcrypt from "bcryptjs";
import User from "../models/User.js";
import jwt from "jsonwebtoken";
export const signup = async(req,res)=>{
    try{
        const {name,password,email,role} = req.body;
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message:"User already exists"});
        }
        const hashpass =await  bcrypt.hash(password,10);
        const user  = await User.create({
            name,
            password:hashpass,
            email,
            role
        });
        res.status(201).json({
            message:"User created successfully",
            user:{
                id:user._id,
                name:user.name,
                email:user.email,
                role:user.role
            }
        });
    }
    catch(error){
        res.status(500).json({ message: error.message});
    }
};

//login 

export const login = async(req,res)=>{
    try{
        const {email,password}= req.body;
        const user = await User.findOne({email});
        if(!user){
           return res.status(404).json({message:"User not found"});
        }
        const ismatch =await bcrypt.compare(password,user.password);
        if(!ismatch){
            return res.status(400).json({message:"password inccorect"});
        }
        const token = jwt.sign(
            {id:user._id,role:user.role},
            process.env.JWT_SECRET,
            {expiresIn:"1d"}
        );
        res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    }
    catch(error){
        res.status(500).json({
            message: error.message
        });
    }
}