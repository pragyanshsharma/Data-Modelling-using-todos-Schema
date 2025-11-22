import mongoose from "mongoose";
const categorySchema = new mongoose.Schema({ 
    //order doesn't matters in objects, order matters in arrays
    description: {
        type: String,
        required: true
    },
    name: {
        type: String,
        required: true
    },
    //we can store images in buffer format in DB, or in folder in server, or third party services like aws bucket, cloudnary via url(string)
    product_image: {
        type: String, //we will store in cloudnary and use its url
    },
    price: {
        type: Number,
        default: 0, 
    },
    stock: {
        type: Number,
        default: 0,
    },
    category:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category", //from export const Category = mongoose.model("Category", CategorySchema);
        required: true
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User", //from export const User = mongoose.model("User", UserSchema);
    }
}, { timestamps: true });
export const Product = mongoose.model("Product", ProductSchema);





