const mongoose = require('mongoose');

const facultySchema = new mongoose.Schema({
  EmployeeCode: { type: String, required: true, unique: true },
  EmployeeName: { type: String, required: true },
  Email: { type: String, required: true },
  Mobile: { type: String, required: true }, // 👈 Use String to preserve full number
  Gender: { type: String, required: true },
  Department: { type: String, required: true },
  Designation: { type: String, required: true },
  Status: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Faculty', facultySchema, 'faculty'); // 👈 Explicitly bind to 'faculty' collection




