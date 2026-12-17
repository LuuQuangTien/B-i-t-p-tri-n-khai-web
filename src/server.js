const express = require("express");
const cors = require("cors");
const { itCenter, courses } = require("./data/itCenter");

const app = express();
const PORT = process.env.PORT || 3000;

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
  res.status(200).json({
    status: "OK",
    message: "Server đang hoạt động bình thường",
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
app.get("/api/courses", (req, res) => {
  const { status } = req.query;

  if (status !== undefined) {
    if (status !== "true" && status !== "false") {
      return res.status(400).json({
        success: false,
        message: "Tham số status không hợp lệ. Vui lòng dùng true hoặc false.",
      });
    }

    const isOpen = status === "true";
    const filteredCourses = courses.filter((course) => course.status === isOpen);

    return res.status(200).json({
      success: true,
      total: filteredCourses.length,
      data: filteredCourses,
    });
  }

  res.status(200).json({
    success: true,
    total: courses.length,
    data: courses,
  });
});

// Chức năng 5: Tìm kiếm khóa học theo tên (không phân biệt hoa/thường)
// Đặt trước route /api/courses/:id để tránh xung đột với :id
app.get("/api/courses/search", (req, res) => {
  const { name } = req.query;

  if (!name || !name.trim()) {
    return res.status(400).json({
      success: false,
      message: "Vui lòng cung cấp từ khóa tìm kiếm (tham số name).",
    });
  }

  const keyword = name.trim().toLowerCase();
  const matchedCourses = courses.filter((course) =>
    course.courseName.toLowerCase().includes(keyword)
  );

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
});

// Chức năng 4: Xem chi tiết khóa học theo id
app.get("/api/courses/:id", (req, res) => {
  const courseId = Number(req.params.id);

  if (!Number.isInteger(courseId) || courseId <= 0) {
    return res.status(400).json({
      success: false,
      message: "Mã khóa học (id) phải là số nguyên dương.",
    });
  }

  const course = courses.find((item) => item.id === courseId);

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
});

// Xử lý route không tồn tại
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Endpoint không tồn tại.",
  });
});

app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
