import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


export const login = async(req,res)=>{

try{

const {email,password}=req.body;


const user = await User.findOne({email});


if(!user){

return res.json({
success:false,
message:"Invalid email or password"
});

}



const isMatch = await bcrypt.compare(
password,
user.password
);


if(!isMatch){

return res.json({
success:false,
message:"Invalid email or password"
});

}



const token = jwt.sign(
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
secure: process.env.NODE_ENV === "production",
sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
maxAge: 7 * 24 * 60 * 60 * 1000,
}
);



res.json({

success:true,

user:{
id:user._id,
name:user.name,
email:user.email
}

});


}
catch(error){

res.json({
success:false,
message:error.message
});

}


};