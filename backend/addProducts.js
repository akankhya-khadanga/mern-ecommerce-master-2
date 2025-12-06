require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/product");
const Category = require("./models/category");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB Connected");
  } catch (err) {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  }
};

const addData = async () => {
  await connectDB();

  // Add categories if not exist
  const categories = ["Electronics", "Clothing", "Books"];
  const categoryIds = {};

  for (const catName of categories) {
    let category = await Category.findOne({ name: catName });
    if (!category) {
      category = new Category({ name: catName });
      await category.save();
      console.log(`Category ${catName} added`);
    } else {
      console.log(`Category ${catName} already exists`);
    }
    categoryIds[catName] = category._id;
  }

  // Add sample products with photos
  const products = [
    {
      name: "Laptop",
      description: "High-performance laptop for work and gaming",
      price: 1000,
      category: categoryIds["Electronics"],
      quantity: 10,
      shipping: true,
      photo: {
        data: Buffer.from(
          "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==",
          "base64"
        ), // Placeholder 1x1 pixel PNG
        contentType: "image/png",
      },
    },
    {
      name: "T-Shirt",
      description: "Comfortable cotton t-shirt",
      price: 20,
      category: categoryIds["Clothing"],
      quantity: 50,
      shipping: false,
      photo: {
        data: Buffer.from(
          "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==",
          "base64"
        ), // Placeholder 1x1 pixel PNG
        contentType: "image/png",
      },
    },
    {
      name: "Book",
      description: "Bestselling novel",
      price: 15,
      category: categoryIds["Books"],
      quantity: 30,
      shipping: true,
      photo: {
        data: Buffer.from(
          "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==",
          "base64"
        ), // Placeholder 1x1 pixel PNG
        contentType: "image/png",
      },
    },
  ];

  for (const prod of products) {
    let product = await Product.findOne({ name: prod.name });
    if (!product) {
      product = new Product(prod);
      await product.save();
      console.log(`Product ${prod.name} added`);
    } else {
      product.photo = prod.photo;
      await product.save();
      console.log(`Product ${prod.name} updated with photo`);
    }
  }

  console.log("All data added successfully");
  mongoose.connection.close();
};

addData();
