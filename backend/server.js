const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");


dotenv.config();
connectDB();

const app = express();


app.use(
  cors({
    origin: true,
    credentials: true,
       allowedHeaders: ["Content-Type", "Authorization"], 
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"], 
  })
);


app.use(express.json())

const userRoutes = require("./routes/userRoutes");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");
const wishlistRoutes = require("./routes/wishlistRoutes")


app.use("/api/products", productRoutes);
app.use("/api/users", userRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/wishlist",wishlistRoutes);


app.get("/",(req,res)=>{
    res.send("welcome to luxora backend")
});

const PORT =process.env.PORT || 5000;


app.listen(PORT,()=>{
    console.log(`server running on port ${PORT}`)
});