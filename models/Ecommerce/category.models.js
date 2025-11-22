// categories will have product categories
import mongoose from "mongoose";
const CategorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    
}, { timestamps: true })
export const Category = mongoose.model("Category", CategorySchema);//mongoose will automatically refine whatever name we write, here try to write the variable name and name equally

