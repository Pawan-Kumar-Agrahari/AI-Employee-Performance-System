const Employee = require('../models/Employee');
const { validationResult } = require('express-validator');

// @desc    Get all employees with pagination, search, and filtering
// @route   GET /api/employees
// @access  Private
const getEmployees = async (req, res, next) => {
  try {
    const { department, skills, experience, search } = req.query;
    
    // Build query object
    let query = {};
    
    // Search by name
    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }
    
    // Filter by department
    if (department) {
      query.department = department;
    }
    
    // Filter by skills (if any of the skills match)
    if (skills) {
      const skillsArray = skills.split(',').map(s => s.trim());
      query.skills = { $in: skillsArray };
    }
    
    // Filter by minimum experience
    if (experience) {
      query.experience = { $gte: Number(experience) };
    }

    const employees = await Employee.find(query).sort({ performanceScore: -1 });
    res.json(employees);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single employee
// @route   GET /api/employees/:id
// @access  Private
const getEmployeeById = async (req, res, next) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) {
      res.status(404);
      return next(new Error('Employee not found'));
    }
    res.json(employee);
  } catch (error) {
    next(error);
  }
};

// @desc    Create new employee
// @route   POST /api/employees
// @access  Private
const createEmployee = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400);
      return next(new Error(errors.array()[0].msg));
    }

    const { email } = req.body;
    
    // Check if employee email exists
    const employeeExists = await Employee.findOne({ email });
    if (employeeExists) {
      res.status(400);
      return next(new Error('Employee email already exists'));
    }

    const employee = await Employee.create(req.body);
    res.status(201).json(employee);
  } catch (error) {
    next(error);
  }
};

// @desc    Update employee
// @route   PUT /api/employees/:id
// @access  Private
const updateEmployee = async (req, res, next) => {
  try {
    // If validation runs on update, check errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400);
      return next(new Error(errors.array()[0].msg));
    }

    let employee = await Employee.findById(req.params.id);
    if (!employee) {
      res.status(404);
      return next(new Error('Employee not found'));
    }

    employee = await Employee.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    
    res.json(employee);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete employee
// @route   DELETE /api/employees/:id
// @access  Private
const deleteEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) {
      res.status(404);
      return next(new Error('Employee not found'));
    }

    await employee.deleteOne();
    res.json({ message: 'Employee removed successfully' });
  } catch (error) {
    next(error);
  }
};

// @desc    Search employees (duplicate endpoint mapping for explicit requirement)
// @route   GET /api/employees/search?department=XYZ
// @access  Private
const searchEmployees = async (req, res, next) => {
  try {
    const { department, skills, experience, search } = req.query;
    let query = {};
    if (search) query.name = { $regex: search, $options: 'i' };
    if (department) query.department = department;
    if (skills) query.skills = { $in: skills.split(',').map(s => s.trim()) };
    if (experience) query.experience = { $gte: Number(experience) };

    const employees = await Employee.find(query).sort({ performanceScore: -1 });
    res.json(employees);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  searchEmployees
};
