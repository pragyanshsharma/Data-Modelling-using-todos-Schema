import mongoose from "mongoose";

const subtodoSchema = new mongoose.Schema({
    content: {
        type: String,
        required: true,
    },
    isCompleted: {
        type: Boolean,
        default: false,
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "UserModel", //equal again to todos model
    },


}, {timestamps: true})

export const Subtodo = mongoose.model("Subtodo", subtodoSchema)







