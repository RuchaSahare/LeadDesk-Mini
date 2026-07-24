import jwt from "jsonwebtoken";


const authMiddleware=(req,res,next)=>{


    try{


        const token=req.cookies.token;



        if(!token){

            return res.json({
                success:false,
                message:"Login required"
            });

        }



        const decoded=jwt.verify(
            token,
            process.env.JWT_SECRET
        );


        req.user=decoded;


        next();



    }catch(error){


        res.json({

            success:false,

            message:"Invalid token"

        });


    }


};


export default authMiddleware;