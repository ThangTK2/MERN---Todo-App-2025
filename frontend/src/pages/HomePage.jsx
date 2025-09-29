import AddTask from "@/components/AddTask";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import StatsAndFilters from "@/components/StatsAndFilters";
import TaskList from "@/components/TaskList";
import TaskListPagination from "@/components/TaskListPagination";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import api from "@/lib/axios";
import { visibleTaskLimit } from "@/lib/data";

const HomePage = () => {
  const [taskBuffer, setTaskBuffer] = useState([]); //taskBuffer: chứa tất cả tasks lấy từ API.
  const [filter, setFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true); // trạng thái loading

  useEffect(() => {
    fetchTasks();
  }, []);

  // logic
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await api.get("/tasks");
      setTaskBuffer(res.data);
    } catch (error) {
      console.error("Lỗi xảy ra khi truy xuất tasks:", error);
      toast.error("Lỗi xảy ra khi truy xuất tasks.");
    } finally {
      setLoading(false);
    }
  };

  // hàm này được gọi khi có sự thay đổi trong tasks (thêm, sửa, xoá)
  // để fetch lại tasks từ API
  const handleTaskChanged = () => {
    fetchTasks();
  };

  // xử lý filter
  const filteredTasks = taskBuffer.filter((task) => {
    if (filter === "all") return true;
    if (filter === "active") return task.status === "active";
    if (filter === "completed") return task.status === "complete";
    return true;
  });
  const completedTasksCount = taskBuffer.filter(
    (t) => t.status === "complete"
  ).length;
  const activeTasksCount = taskBuffer.filter(
    (t) => t.status === "active"
  ).length;

  // phân trang
  // lấy các task của trang hiện tại
  const visibleTasks = filteredTasks.slice(
    (page - 1) * visibleTaskLimit,
    page * visibleTaskLimit
  );
  // nếu xoá task mà trang hiện tại ko còn task nào thì quay về trang trước
  if (visibleTasks.length === 0 && page > 1) {
    setPage(page - 1);
  }
  const totalPages = Math.ceil(filteredTasks.length / visibleTaskLimit);
  const handleNext = () => {
    if (page < totalPages) {
      setPage((prev) => prev + 1);
    }
  };
  const handlePrev = () => {
    if (page > 1) {
      setPage((prev) => prev - 1);
    }
  };
  const handlePageChange = (newPage) => {
    setPage(newPage);
  };
  // mỗi khi filter thay đổi thì set page về 1
  useEffect(() => {
    setPage(1);
  }, [filter]);

  return (
    <div className="min-h-screen w-full bg-[#fefcff] relative">
      {/* Dreamy Sky Pink Glow */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `
        radial-gradient(circle at 30% 70%, rgba(173, 216, 230, 0.35), transparent 60%),
        radial-gradient(circle at 70% 30%, rgba(255, 182, 193, 0.4), transparent 60%)`,
        }}
      />
      <div className="container pt-8 mx-auto relative z-10 ">
        <div className="w-full max-w-2xl p-6 mx-auto space-y-6">
          <Header />

          {/* Thêm Tasks */}
          <AddTask handleNewTaskAdded={handleTaskChanged} />

          {/* Thống Kê và Bộ lọc */}
          <StatsAndFilters
            completedTasksCount={completedTasksCount}
            activeTasksCount={activeTasksCount}
            filter={filter}
            setFilter={setFilter}
          />

          {/* Danh Sách Tasks */}
          <TaskList
            filteredTasks={visibleTasks}
            handleTaskChanged={handleTaskChanged}
            filter={filter}
            loading={loading}
          />

          {/* Phân Trang và Lọc Theo Date */}
          <div className="flex flex-col items-center justify-center gap-6 sm:flex-row">
            <TaskListPagination
              handleNext={handleNext}
              handlePrev={handlePrev}
              handlePageChange={handlePageChange}
              page={page}
              totalPages={totalPages}
            />
          </div>

          <Footer />
        </div>
      </div>
    </div>
  );
};

export default HomePage;
