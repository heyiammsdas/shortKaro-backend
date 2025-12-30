import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import urlRoutes from "./routes/url.route.js";
import cors from "cors";

dotenv.config();
const app = express();

app.use(cors()); 
app.use(express.json());

connectDB();

app.use("/api/url", urlRoutes);

app.use("/", urlRoutes) ;

app.get("/", (req, res) => {
  res.send("URL Shortener API is running!");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});