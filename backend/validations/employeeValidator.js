const { check } = require('express-validator');

const employeeValidationRules = () => {
  return [
    check('name', 'Name is required').notEmpty(),
    check('email', 'Please include a valid email').isEmail(),
    check('department', 'Department is required').notEmpty(),
    check('skills', 'Skills must be an array with at least one skill').isArray({ min: 1 }),
    check('performanceScore', 'Performance score must be between 0 and 100').isFloat({ min: 0, max: 100 }),
    check('experience', 'Experience is required and cannot be negative').isFloat({ min: 0 })
  ];
};

module.exports = {
  employeeValidationRules,
};
