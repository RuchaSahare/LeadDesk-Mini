import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./models/User.js";


const createAdmin = async()=>{

    try{

        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected");


        const hashedPassword = await bcrypt.hash(
            "Admin@12345",
            10
        );


        const user = await User.create({

            name:"Admin",

            email:"admin@gmail.com",

            password:hashedPassword

        });


        console.log("Admin created:", user.email);


        process.exit();


    }
    catch(error){

        console.log(error.message);

        process.exit(1);

    }

};


createAdmin();