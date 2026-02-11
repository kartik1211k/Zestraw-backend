
import mongoose from "mongoose";
import dotenv from "dotenv";
import { Product } from "./models/product.models.js";

dotenv.config();

const products = [
    {
        name: "Women Round Neck Cotton Top",
        description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
        price: 100,
        image: ["https://www.iskconmysore.org/wp-content/uploads/2022/11/Untitled-2.jpg"],
        category: "Women",
        subCategory: "Topwear",
        sizes: ["S", "M", "L"],
        bestseller: true,
        date: Date.now()
    },
    {
        name: "Men Round Neck Pure Cotton T-shirt",
        description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
        price: 200,
        image: ["https://www.iskconmysore.org/wp-content/uploads/2022/11/Untitled-2.jpg"],
        category: "Men",
        subCategory: "Topwear",
        sizes: ["M", "L", "XL"],
        bestseller: true,
        date: Date.now()
    },
    {
        name: "Girls Round Neck Cotton Top",
        description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
        price: 220,
        image: ["https://www.iskconmysore.org/wp-content/uploads/2022/11/Untitled-2.jpg"],
        category: "Kids",
        subCategory: "Topwear",
        sizes: ["S", "L", "XL"],
        bestseller: true,
        date: Date.now()
    },
    {
        name: "Men Round Neck Pure Cotton T-shirt",
        description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
        price: 110,
        image: ["https://www.iskconmysore.org/wp-content/uploads/2022/11/Untitled-2.jpg"],
        category: "Men",
        subCategory: "Topwear",
        sizes: ["S", "M", "XXL"],
        bestseller: true,
        date: Date.now()
    },
    {
        name: "Women Round Neck Cotton Top",
        description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
        price: 130,
        image: ["https://www.iskconmysore.org/wp-content/uploads/2022/11/Untitled-2.jpg"],
        category: "Women",
        subCategory: "Topwear",
        sizes: ["M", "L", "XL"],
        bestseller: true,
        date: Date.now()
    },
    {
        name: "Girls Round Neck Cotton Top",
        description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
        price: 140,
        image: ["https://www.iskconmysore.org/wp-content/uploads/2022/11/Untitled-2.jpg"],
        category: "Kids",
        subCategory: "Topwear",
        sizes: ["S", "L", "XL"],
        bestseller: true,
        date: Date.now()
    },
    {
        name: "Men Tapered Fit Flat-Front Trousers",
        description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
        price: 190,
        image: ["https://www.iskconmysore.org/wp-content/uploads/2022/11/Untitled-2.jpg"],
        category: "Men",
        subCategory: "Bottomwear",
        sizes: ["S", "L", "XL"],
        bestseller: false,
        date: Date.now()
    },
    {
        name: "Men Round Neck Pure Cotton T-shirt",
        description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
        price: 140,
        image: ["https://www.iskconmysore.org/wp-content/uploads/2022/11/Untitled-2.jpg"],
        category: "Men",
        subCategory: "Topwear",
        sizes: ["S", "M", "L", "XL"],
        bestseller: false,
        date: Date.now()
    },
    {
        name: "Girls Round Neck Cotton Top",
        description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
        price: 100,
        image: ["https://www.iskconmysore.org/wp-content/uploads/2022/11/Untitled-2.jpg"],
        category: "Kids",
        subCategory: "Topwear",
        sizes: ["M", "L", "XL"],
        bestseller: false,
        date: Date.now()
    },
    {
        name: "Men Tapered Fit Flat-Front Trousers",
        description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
        price: 110,
        image: ["https://www.iskconmysore.org/wp-content/uploads/2022/11/Untitled-2.jpg"],
        category: "Men",
        subCategory: "Bottomwear",
        sizes: ["S", "L", "XL"],
        bestseller: false,
        date: Date.now()
    },
    {
        name: "Men Round Neck Pure Cotton T-shirt",
        description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
        price: 120,
        image: ["https://www.iskconmysore.org/wp-content/uploads/2022/11/Untitled-2.jpg"],
        category: "Men",
        subCategory: "Topwear",
        sizes: ["S", "M", "L"],
        bestseller: false,
        date: Date.now()
    },
    {
        name: "Men Round Neck Pure Cotton T-shirt",
        description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
        price: 150,
        image: ["https://www.iskconmysore.org/wp-content/uploads/2022/11/Untitled-2.jpg"],
        category: "Men",
        subCategory: "Topwear",
        sizes: ["S", "M", "L", "XL"],
        bestseller: false,
        date: Date.now()
    },
    {
        name: "Women Round Neck Cotton Top",
        description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
        price: 130,
        image: ["https://www.iskconmysore.org/wp-content/uploads/2022/11/Untitled-2.jpg"],
        category: "Women",
        subCategory: "Topwear",
        sizes: ["S", "M", "L", "XL"],
        bestseller: false,
        date: Date.now()
    },
    {
        name: "Boy Round Neck Pure Cotton T-shirt",
        description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
        price: 160,
        image: ["https://www.iskconmysore.org/wp-content/uploads/2022/11/Untitled-2.jpg"],
        category: "Kids",
        subCategory: "Topwear",
        sizes: ["S", "M", "L", "XL"],
        bestseller: false,
        date: Date.now()
    },
    {
        name: "Men Tapered Fit Flat-Front Trousers",
        description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
        price: 140,
        image: ["https://www.iskconmysore.org/wp-content/uploads/2022/11/Untitled-2.jpg"],
        category: "Men",
        subCategory: "Bottomwear",
        sizes: ["S", "M", "L", "XL"],
        bestseller: false,
        date: Date.now()
    },
    {
        name: "Girls Round Neck Cotton Top",
        description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
        price: 170,
        image: ["https://www.iskconmysore.org/wp-content/uploads/2022/11/Untitled-2.jpg"],
        category: "Kids",
        subCategory: "Topwear",
        sizes: ["S", "M", "L", "XL"],
        bestseller: false,
        date: Date.now()
    },
    {
        name: "Men Tapered Fit Flat-Front Trousers",
        description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
        price: 150,
        image: ["https://www.iskconmysore.org/wp-content/uploads/2022/11/Untitled-2.jpg"],
        category: "Men",
        subCategory: "Bottomwear",
        sizes: ["S", "M", "L", "XL"],
        bestseller: false,
        date: Date.now()
    },
    {
        name: "Boy Round Neck Pure Cotton T-shirt",
        description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
        price: 180,
        image: ["https://www.iskconmysore.org/wp-content/uploads/2022/11/Untitled-2.jpg"],
        category: "Kids",
        subCategory: "Topwear",
        sizes: ["S", "M", "L", "XL"],
        bestseller: false,
        date: Date.now()
    },
    {
        name: "Boy Round Neck Pure Cotton T-shirt",
        description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
        price: 160,
        image: ["https://www.iskconmysore.org/wp-content/uploads/2022/11/Untitled-2.jpg"],
        category: "Kids",
        subCategory: "Topwear",
        sizes: ["S", "M", "L", "XL"],
        bestseller: false,
        date: Date.now()
    },
    {
        name: "Women Palazzo Pants with Waist Belt",
        description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
        price: 190,
        image: ["https://www.iskconmysore.org/wp-content/uploads/2022/11/Untitled-2.jpg"],
        category: "Women",
        subCategory: "Bottomwear",
        sizes: ["S", "M", "L", "XL"],
        bestseller: false,
        date: Date.now()
    },
    {
        name: "Women Zip-Front Relaxed Fit Jacket",
        description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
        price: 170,
        image: ["https://www.iskconmysore.org/wp-content/uploads/2022/11/Untitled-2.jpg"],
        category: "Women",
        subCategory: "Winterwear",
        sizes: ["S", "M", "L", "XL"],
        bestseller: false,
        date: Date.now()
    },
    {
        name: "Women Palazzo Pants with Waist Belt",
        description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
        price: 200,
        image: ["https://www.iskconmysore.org/wp-content/uploads/2022/11/Untitled-2.jpg"],
        category: "Women",
        subCategory: "Bottomwear",
        sizes: ["S", "M", "L", "XL"],
        bestseller: false,
        date: Date.now()
    },
    {
        name: "Boy Round Neck Pure Cotton T-shirt",
        description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
        price: 180,
        image: ["https://www.iskconmysore.org/wp-content/uploads/2022/11/Untitled-2.jpg"],
        category: "Kids",
        subCategory: "Topwear",
        sizes: ["S", "M", "L", "XL"],
        bestseller: false,
        date: Date.now()
    },
    {
        name: "Boy Round Neck Pure Cotton T-shirt",
        description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
        price: 210,
        image: ["https://www.iskconmysore.org/wp-content/uploads/2022/11/Untitled-2.jpg"],
        category: "Kids",
        subCategory: "Topwear",
        sizes: ["S", "M", "L", "XL"],
        bestseller: false,
        date: Date.now()
    },
    {
        name: "Girls Round Neck Cotton Top",
        description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
        price: 190,
        image: ["https://www.iskconmysore.org/wp-content/uploads/2022/11/Untitled-2.jpg"],
        category: "Kids",
        subCategory: "Topwear",
        sizes: ["S", "M", "L", "XL"],
        bestseller: false,
        date: Date.now()
    }
];

const connectDB = async () => {
    try {
        await mongoose.connect(`${process.env.MONGODB_URI}/e-commerce`);
        console.log("DB Connected");

        await Product.deleteMany({});
        console.log("Old products deleted");

        await Product.insertMany(products);
        console.log("New products added");

        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

connectDB();
