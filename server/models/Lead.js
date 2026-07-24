import mongoose from "mongoose";


const leadSchema = new mongoose.Schema(

{
    name:{
        type:String,
        required:true
    },

    email:{
        type:String,
        required:true
    },

    budget:{
        type:Number,
        required:true
    },

    message:{
        type:String,
        required:true
    },

    status:{
        type:String,
        enum:[
            "New",
            "Contacted",
            "Closed"
        ],
        default:"New"
    }

},

{
    timestamps:true
}

);


const Lead = mongoose.model(
    "Lead",
    leadSchema
);


export default Lead;