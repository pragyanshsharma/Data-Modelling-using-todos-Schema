import mongoose from "mongoose";

const todoSchema = new mongoose.Schema({
        content: {
            type: String,
            required: true,
        },
        isCompleted: { //if all todo done,then this will be marked
            type: Boolean,
            default: false,
        },
        createdBy: {                    //to show who created the todo 
            type: mongoose.Schema.Types.ObjectId, //ObjectId in types that is in schema that is in mongoose, now we should give a reference
            ref: "UserModel",        //this User = export const User = mongoose.model("UserModel", UserSchema)      //model making, will run first in mongoose
            required: true,
        },
        subtodo: [ //here we add subtodos as objects(array of subtodos), will give reference 
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "SubTodo", //referencing from export const Subtodo = mongoose.model("Subtodo", subtodoSchema)
                required: true, 
            }
    
        ],
        createdAt: {
            type: Date,
            default: Date.now,
        },
        updatedAt: {
            type: Date,
            default: Date.now,
        },
    
    }, {timestamps: true})


export const Todo = mongoose.model("Todo", todoSchema)