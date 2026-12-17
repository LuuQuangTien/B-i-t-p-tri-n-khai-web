const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true, unique: true },
    courseName: { type: String, required: true, trim: true },
    duration: { type: Number, required: true },
    tuition: { type: Number, required: true },
    description: { type: String, required: true },
    status: { type: Boolean, required: true, default: true },
  },
  {
    versionKey: false,
  }
);

module.exports = mongoose.model("Course", courseSchema, "khoaHoc");
