import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
    order_price: {
        type: number,
        required: true,
    },
    customer:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",  //from export const User = mongoose.model("User", UserSchema)
    },
    order_items: {
        type:[OrderItemSchema], //from const OrderItemSchema = new mongoose.Schema({, instead of making another schema we could have also just make another array(of productid and quantity) inside 1 object
        required: true,
    },
    address: {        //here also like orderitemschma we can create a whole new schema adn add it or create an array
        type: String,
        required: true,
    },
    status:{
        type: String,
        enum: ["PENDING", "CANCELLED", "DELIVERED"],//enumerations
        default: "PENDING"

    }

    
}, { timestamps: true });

//we will make another schema to define the order structure, not using timestamps cause already in its superset orderSchema
const OrderItemSchema = new mongoose.Schema({
    product_Id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product"   //fromexport const Product = mongoose.model("Product", ProductSchema);
    },
    quantity: {
        type: Number,
        required: true,
        default: 1
    }
});

export const Order = mongoose.model("Order", OrderSchema);