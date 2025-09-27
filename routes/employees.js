// routes/employees.js

const express = require('express');
const router = express.Router();
const employeeController = require('../controllers/EmployeeController');

// Employee Routes (CRUD)
router.get('/', employeeController.list); // /employees
router.get('/show/:id', employeeController.show); // /employees/show/:id
router.get('/create', employeeController.create); // /employees/create
router.post('/save', employeeController.save); // /employees/save
router.get('/edit/:id', employeeController.edit); // /employees/edit/:id
router.post('/update/:id', employeeController.update); // /employees/update/:id
router.post('/delete/:id', employeeController.delete); // /employees/delete/:id

module.exports = router;