import mongoose from "mongoose";
const doctorSchema = new mongoose.Schema({
    doctor_name: {
        type: String,
        required: true
    },
    doctor_sal:{
        type: String,
        required: true
    },
    doctor_qualification:{
        type: String,
        required: true
    },
    doctor_experience:{
        type: String,
        default: 0
    },
    doctor_workin: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Hospital"  //from export const Hospital =  mongoose.model("Hospital", hospitalSchema);
    }

}, {timestamps: true});
export const Doctor =  mongoose.model("Doctor", doctorSchema);

