import mongoose from 'mongoose'           //importing mongoose
const UserSchema = new mongoose.Schema({   // by object, making a schema 
    //datafields, we will make them as object
    username: {
    type: String,
    required: true, //compulsory
    unique: true,   //should be unique
    lowercase: true, //should be lowercase
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
    },
    password: {
        type: String,
        required: [true, "password required"] //validation, :if not true, password required message will be displayed
    },
    isACtive: {
        type: Boolean,
        default: true,
    }
},
{timestamps: true})               //will use createdAt & deletedAt

//here User will become users in moongodb
export const User = mongoose.model("UserModel", UserSchema)      //model making, will run first in mongoose










