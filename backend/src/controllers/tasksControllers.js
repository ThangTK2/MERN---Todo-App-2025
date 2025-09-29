import Task from "../models/Task.js";

export const getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: "desc" }); // Lấy tất cả tasks từ db và sắp xếp theo thời gian tạo mới nhất
    res.status(200).json(tasks);
  } catch (error) {
    console.error("Lỗi khi gọi getAllTasks", error);
    res.status(500).json({ message: "Lỗi hệ thống" });
  }
};

export const createTask = async (req, res) => {
  try {
    const { title } = req.body; // Lấy title trong (body) theo yêu cầu của client gửi lên dưới dạng json
    if (!title) {
      return res.status(400).json({ message: "Title là bắt buộc" });
    }
    const newTask = new Task({ title });
    await newTask.save(); // Lưu task vào db
    res.status(201).json(newTask);
  } catch (error) {
    console.error("Lỗi khi gọi createTask", error);
    res.status(500).json({ message: "Lỗi hệ thống" });
  }
};

export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, status, completedAt } = req.body;
    const updatedTask = await Task.findByIdAndUpdate(
      id,
      { title, status, completedAt },
      { new: true }
    );
    if (!updatedTask) {
      return res.status(404).json({ message: "Task không tồn tại" });
    }
    res.status(200).json(updatedTask);
  } catch (error) {
    console.error("Lỗi khi gọi updateTask", error);
    res.status(500).json({ message: "Lỗi hệ thống" });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedTask = await Task.findByIdAndDelete(id);
    if (!deletedTask) {
      return res.status(404).json({ message: "Task không tồn tại" });
    }
    res.status(200).json({ message: "Xóa task thành công" });
  } catch (error) {
    console.error("Lỗi khi gọi deleteTask", error);
    res.status(500).json({ message: "Lỗi hệ thống" });
  }
};

// tasksControllers.js: là nơi chứa logic xử lý các yêu cầu liên quan đến tasks (tạo, đọc, cập nhật, xóa).
