const mongoose = require("mongoose");

// Define the schema with validation and required fields
const EmployeeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Employee name is required.'], // Added validation
    trim: true
  },
  address: {
    type: String,
    required: [true, 'Address is required.'], // Added validation
    trim: true
  },
  position: {
    type: String,
    required: [true, 'Position is required.'], // Added validation
    trim: true
  },
  salary: {
    type: Number,
    required: [true, 'Salary is required.'], // Added validation
    min: [0, 'Salary must be a non-negative number.'] // Added minimum validation
  }
}, { 
  // Using timestamps: true adds createdAt and updatedAt fields automatically
  // This replaces the manual 'updated_at' field in the original schema
  timestamps: true 
});

// The original EmployeeController saves 'updated_at: Date.now()' manually.
// To fix the error caused by replacing updated_at with timestamps: true,
// we need to remove 'updated_at: Date.now()' from the employeeController.save method.

module.exports = mongoose.model("Employee", EmployeeSchema);