import express from "express";
import taskRoute from "./routes/tasksRouters.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const PORT = process.env.PORT || 5001;

const app = express();

app.use(express.json()); // Giúp server hiểu dữ liệu dạng json
app.use(cors({ origin: "http://localhost:5173" })); // Nếu muốn chỉ cho phép 5173

app.use("/api/tasks", taskRoute);

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`server bắt đầu ${PORT}...`);
    });
  })
  .catch((error) => {
    console.error("Kết nối DB thất bại", error);
  });
