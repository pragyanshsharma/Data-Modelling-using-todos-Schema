import mongoose from "mongoose";
const patientSchema = new mongoose.Schema({
    patient_name: {
        type: String,
        required: true,
    },
    patient_age: {
        type: Number,
        required: true,
    },
    patient_bloodgrp:{
        type: String,
        required: true,
    },
    diagnosedwith: {
        type: String,
        required: true,
    },
    patient_address:{
        type: String,
        required: true,
    },
    patient_gender:{
        type: String,
        enum: ["M", "F", "O"],
        required: true,
    },
    patient_admitted_in:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Hospital",
    } 
    

}, {timestamps: true});
export const Patient =  mongoose.model("Patient", patientSchema);











