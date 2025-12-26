import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import data_route from "./src/routes/data_route.js";

dotenv.config();
const app = express();

app.use(cors({
  origin:"http://localhost:5173",
  methods: ["POST","GET","PUT","DELETE"],
  allowedHeaders:["Content-Type","Authorization"],
}));

app.use(express.json());
const PORT = process.env.PORT || 3000;

app.get("/",(req,res)=>{
  res.send("server running sucessfully");
})

app.use("/data",data_route);

app.listen(PORT,()=>{
  console.log(`Server is running on port ${PORT}`);
})