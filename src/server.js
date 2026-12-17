require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Course = require("./models/Course");

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/BTTrienKhaiWeb";

const itCenter = {
  name: "Trung tâm Đào tạo Tin học TechEdu",
  address: "123 Đường Nguyễn Văn Cừ, Quận 5, TP. Hồ Chí Minh",
  phone: "0901 234 567",
  email: "contact@techedu.edu.vn",
};

app.use(cors());
app.use(express.json());

// Root endpoint
app.get("/", (req, res) => {
  res.json({
    message: "Chào mừng đến với API Trung tâm Đào tạo Tin học",
    endpoints: [
      "GET /health",
      "GET /api/center",
      "GET /api/courses",
      "GET /api/courses?status=true",
      "GET /api/courses/search?name=React",
      "GET /api/courses/:id",
    ],
  });
});

// Chức năng 1: Kiểm tra trạng thái Server
app.get("/health", (req, res) => {
  const dbReady = mongoose.connection.readyState === 1;
  res.status(200).json({
    status: "OK",
    message: "Server đang hoạt động bình thường",
    database: dbReady ? "connected" : "disconnected",
    timestamp: new Date().toISOString(),
  });
});

// Chức năng 2: Lấy thông tin trung tâm
app.get("/api/center", (req, res) => {
  res.status(200).json({
    success: true,
    data: itCenter,
  });
});

// Chức năng 3: Hiển thị danh sách khóa học (hỗ trợ lọc theo status)
app.get("/api/courses", async (req, res) => {
  try {
    const { status } = req.query;
    const filter = {};

    if (status !== undefined) {
      if (status !== "true" && status !== "false") {
        return res.status(400).json({
          success: false,
          message: "Tham số status không hợp lệ. Vui lòng dùng true hoặc false.",
        });
      }
      filter.status = status === "true";
    }

    const courses = await Course.find(filter, { _id: 0 }).sort({ id: 1 });

    res.status(200).json({
      success: true,
      total: courses.length,
      data: courses,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Lỗi máy chủ khi lấy danh sách khóa học.",
      error: error.message,
    });
  }
});

// Chức năng 5: Tìm kiếm khóa học theo tên (không phân biệt hoa/thường)
// Đặt trước route /api/courses/:id để tránh xung đột với :id
app.get("/api/courses/search", async (req, res) => {
  try {
    const { name } = req.query;

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Vui lòng cung cấp từ khóa tìm kiếm (tham số name).",
      });
    }

    const escapedKeyword = name.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const matchedCourses = await Course.find(
      { courseName: { $regex: escapedKeyword, $options: "i" } },
      { _id: 0 }
    ).sort({ id: 1 });

    if (matchedCourses.length === 0) {
      return res.status(404).json({
        success: false,
        message: `Không tìm thấy khóa học nào phù hợp với từ khóa "${name}".`,
        total: 0,
        data: [],
      });
    }

    res.status(200).json({
      success: true,
      total: matchedCourses.length,
      data: matchedCourses,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Lỗi máy chủ khi tìm kiếm khóa học.",
      error: error.message,
    });
  }
});

// Chức năng 4: Xem chi tiết khóa học theo id
app.get("/api/courses/:id", async (req, res) => {
  try {
    const courseId = Number(req.params.id);

    if (!Number.isInteger(courseId) || courseId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Mã khóa học (id) phải là số nguyên dương.",
      });
    }

    const course = await Course.findOne({ id: courseId }, { _id: 0 });

    if (!course) {
      return res.status(404).json({
        success: false,
        message: `Không tìm thấy khóa học có mã id = ${courseId}.`,
      });
    }

    res.status(200).json({
      success: true,
      data: course,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Lỗi máy chủ khi lấy chi tiết khóa học.",
      error: error.message,
    });
  }
});

// Xử lý route không tồn tại
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Endpoint không tồn tại.",
  });
});

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("Đã kết nối MongoDB thành công");
    app.listen(PORT, () => {
      console.log(`Server đang chạy tại http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Lỗi kết nối MongoDB:", err.message);
    process.exit(1);
  });
