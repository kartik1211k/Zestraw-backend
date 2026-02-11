import mongoose, { Schema } from "mongoose";

const ProductSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    image: {
        type: Array,
        required: true,
    },
    category: {
        type: String,
        required: true,
    },
    sizes: {
        type: [
            {
                size: { type: String, required: true },
                price: { type: Number, required: true }
            }
        ],
        required: true,
    },
    bestseller: {
        type: Boolean,
        default: false // set it to false by default. This makes sure that the field is not left undefined, which may lead to confusion.
    },
},
    // Automatically adds createdAt and updatedAt
    { timestamps: true }
)


export const Product = mongoose.models.Product || mongoose.model("Product", ProductSchema);
