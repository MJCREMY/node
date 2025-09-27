const mongoose = require("mongoose");


const EmployeeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Employee name is required.'], 
    trim: true
  },
  address: {
    type: String,
    required: [true, 'Address is required.'], 
    trim: true
  },
  position: {
    type: String,
    required: [true, 'Position is required.'], 
    trim: true
  },
  salary: {
    type: Number,
    required: [true, 'Salary is required.'], 
    min: [0, 'Salary must be a non-negative number.'] 
  }
}, { 

  timestamps: true 
});


module.exports = mongoose.model("Employee", EmployeeSchema);