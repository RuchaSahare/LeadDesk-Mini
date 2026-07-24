import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";




// Login
export const login = async(req,res)=>{

    try{

        const {email,password}=req.body;


        const user=await User.findOne({email});


        if(!user){

            return res.json({
                success:false,
                message:"Invalid email or password"
            });

        }



        const match=await bcrypt.compare(
            password,
            user.password
        );


        if(!match){

            return res.json({
                success:false,
                message:"Invalid email or password"
            });

        }



        const token=jwt.sign(
            {
                id:user._id
            },
            process.env.JWT_SECRET,
            {
                expiresIn:"7d"
            }
        );



        res.cookie(
            "token",
            token,
            {
                httpOnly:true,
                secure:true,
                sameSite:"none",
                maxAge:7*24*60*60*1000
            }
        );



        res.json({

            success:true,

            user:{
                name:user.name,
                email:user.email
            }

        });



    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }

};





// Profile
export const profile = async(req,res)=>{

    try{

        const user=await User.findById(req.user.id)
        .select("-password");


        res.json({
            success:true,
            user
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }

};