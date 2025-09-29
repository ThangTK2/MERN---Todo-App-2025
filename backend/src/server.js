import express from "express";
import taskRoute from "./routes/tasksRouters.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import cors from "cors";
import path from "path"; // Thư viện xử lý đường dẫn

dotenv.config();

const PORT = process.env.PORT || 5001;
const __dirname = path.resolve(); // Lấy đường dẫn tuyệt đối của thư mục hiện tại

const app = express();

app.use(express.json()); // Giúp server hiểu dữ liệu dạng json

// trong môi trường development
if (process.env.NODE_ENV !== "production") {
  app.use(cors({ origin: "http://localhost:5173" })); // Nếu muốn chỉ cho phép 5173
}

app.use("/api/tasks", taskRoute);

// trong môi trường production
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist"))); // Phục vụ file tĩnh từ thư mục dist
  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/dist/index.html")); // Gửi file index.html cho mọi yêu cầu page không khớp
  });
}

// Kết nối DB và khởi động server
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`server bắt đầu ${PORT}...`);
    });
  })
  .catch((error) => {
    console.error("Kết nối DB thất bại", error);
  });
