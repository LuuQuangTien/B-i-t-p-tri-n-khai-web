const itCenter = {
  name: "Trung tâm Đào tạo Tin học ABC",
  address: "123 Đường Nguyễn Văn A, Quận 1, TP. Hồ Chí Minh",
  phone: "0901 234 567",
  email: "lienhe@trungtamabc.edu.vn",
};

const courses = [
  {
    id: 1,
    courseName: "Lập trình Web với React",
    duration: 45,
    tuition: 4500000,
    description:
      "Khóa học xây dựng giao diện web với React cơ bản đến nâng cao. Giảng viên: Nguyễn Văn A.",
    status: true,
  },
  {
    id: 2,
    courseName: "Lập trình Backend với Node.js & Express",
    duration: 40,
    tuition: 4000000,
    description:
      "Xây dựng RESTful API với Node.js, Express và triển khai lên Render. Giảng viên: Trần Thị B.",
    status: true,
  },
  {
    id: 3,
    courseName: "React Native cơ bản",
    duration: 50,
    tuition: 5000000,
    description:
      "Phát triển ứng dụng di động đa nền tảng bằng React Native. Giảng viên: Lê Văn C.",
    status: true,
  },
  {
    id: 4,
    courseName: "Tin học văn phòng nâng cao",
    duration: 30,
    tuition: 1800000,
    description:
      "Thành thạo Word, Excel và PowerPoint phục vụ công việc văn phòng. Giảng viên: Phạm Thị D.",
    status: false,
  },
  {
    id: 5,
    courseName: "Nhập môn Lập trình Python",
    duration: 36,
    tuition: 3200000,
    description:
      "Làm quen tư duy lập trình và cú pháp Python cho người mới bắt đầu. Giảng viên: Hoàng Văn E.",
    status: true,
  },
  {
    id: 6,
    courseName: "Thiết kế giao diện UI/UX cơ bản",
    duration: 32,
    tuition: 3500000,
    description:
      "Nguyên lý thiết kế giao diện người dùng và thực hành trên Figma. Giảng viên: Nguyễn Thị F.",
    status: false,
  },
];

module.exports = {
  itCenter,
  courses,
};
