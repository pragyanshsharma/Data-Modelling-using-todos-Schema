import mongoose from "mongoose";
const UserSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true, 
        unique: true,   //should be unique
        lowercase: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true
    },

}, { timestamps: true })
export const User = mongoose.model("User", UserSchema);//name=User, based on UserSchema




