// controllers/EmployeeController.js

const Employee = require('../models/Employee');
const employeeController = {};

// List all employees
employeeController.list = async (req, res) => {
  try {
    const employees = await Employee.find({});
    res.render("employee/index", { employees });
  } catch (err) {
    console.error("Error fetching employees:", err.message);
    res.status(500).send("Internal Server Error: " + err.message);
  }
};

// Show single employee by ID
employeeController.show = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) {
      return res.status(404).send("Employee Not Found!");
    }
    res.render("employee/show", { employee });
  } catch (err) {
    console.error("Error fetching employee:", err.message);
    res.status(500).send("Internal Server Error: " + err.message);
  }
};

// Render create form
employeeController.create = (req, res) => {
  res.render("employee/create", { errors: [] });
};

// Save new employee
employeeController.save = async (req, res) => {
  try {
    const employee = new Employee({
      name: req.body.name,
      address: req.body.address,
      position: req.body.position,
      salary: req.body.salary,
      updated_at: Date.now()
    });
    await employee.save();
    console.log("Successfully created an employee.");
    res.redirect("/employees/show/" + employee._id);
  } catch (err) {
    console.error("Error saving employee:", err.message);
    if (err.name === 'ValidationError') {
      const validationErrors = Object.values(err.errors).map(e => e.message);
      return res.status(400).render("employee/create", { errors: validationErrors });
    }
    res.status(500).send("Internal Server Error: " + err.message);
  }
};

// Render edit form
employeeController.edit = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) {
      return res.status(404).send("Employee Not Found!");
    }
    res.render("employee/edit", { employee, error: null });
  } catch (err) {
    console.error("Error fetching employee for edit:", err.message);
    res.status(500).send("Internal Server Error: " + err.message);
  }
};

// Update employee
employeeController.update = async (req, res) => {
  try {
    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!employee) {
      return res.status(404).send("Employee Not Found!");
    }
    res.redirect("/employees/show/" + employee._id);
  } catch (err) {
    console.error("Error updating employee:", err.message);
    // Note: This error rendering logic assumes the view exists and can handle errors
    res.status(400).render("employee/edit", { employee: req.body, error: err.message }); 
  }
};

// Delete employee
employeeController.delete = async (req, res) => {
  try {
    const deletedEmployee = await Employee.findByIdAndDelete(req.params.id);
    if (!deletedEmployee) {
      return res.status(404).send("Employee not found");
    }
    console.log("Employee Deleted!");
    res.redirect("/employees");
  } catch (err) {
    console.error("Error deleting employee:", err.message);
    res.status(500).send("Internal Server Error: " + err.message);
  }
};

module.exports = employeeController;