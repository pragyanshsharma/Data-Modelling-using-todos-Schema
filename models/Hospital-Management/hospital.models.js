import mongoose from "mongoose";
const hospitalSchema = new mongoose.Schema({
    hospital_name:{
        type:String,
        required:true,
    },
    hospital_addressline1:{
        type:String,
        required:true,
    },
     hospital_addressline1:{
        type:String,
        required:true,
    },
    hospital_city:{
        type:String,
        required:true,
    },
    hospital_pincode:{
        type:String,
        required:true,
    },
    hospital_SpecializedIn:[
        {
            type:String,
        }
    ],

}, {timestamps: true});
export const Hospital =  mongoose.model("Hospital", hospitalSchema);

