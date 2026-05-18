const express = require('express');
const router = express.Router();
const {
  getEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  searchEmployees
} = require('../controllers/employeeController');
const { protect } = require('../middleware/authMiddleware');
const { employeeValidationRules } = require('../validations/employeeValidator');

// Apply protection middleware to all employee routes
router.use(protect);

router.route('/')
  .get(getEmployees)
  .post(employeeValidationRules(), createEmployee);

router.get('/search', searchEmployees);

router.route('/:id')
  .get(getEmployeeById)
  .put(employeeValidationRules(), updateEmployee)
  .delete(deleteEmployee);

module.exports = router;
