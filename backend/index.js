import express from "express";
import dotenv from "dotenv";
dotenv.config();
import cookieParser from "cookie-parser";
import cors from "cors";
import db from "./config/Database.js";
// import Users from "./model/UserModel.js";
import router from "./routes/index.js";
const app = express()

try {
    await db.authenticate();
    console.log("Database Berhasil Terhubung")

    // Sync all untuk model yang telah dibuat
    // await db.sync(); 
} catch (error) {
    console.error(error);
    
}

app.use(cors({credentials:true, origin:'http://localhost:5173'}));
app.use(cookieParser());
app.use(express.json());
app.use("/", router);

app.listen(5000, ()=> console.log("Server running at port 5000"))