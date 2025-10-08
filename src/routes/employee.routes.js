const router = require('express').Router();
const { body, param, query } = require('express-validator');
const validate = require('../middleware/validate');
const empCtrl = require('../controllers/employee.controller');

// Get all employees
router.get('/employees', empCtrl.list);

// Create new employee
router.post('/employees', [
  body('first_name').notEmpty(),
  body('last_name').notEmpty(),
  body('email').isEmail(),
  body('position').notEmpty(),
  body('salary').isNumeric(),
  body('date_of_joining').isISO8601(),
  body('department').notEmpty()
], validate, empCtrl.create);

// Get employee by ID
router.get('/employees/:eid', [param('eid').isMongoId()], validate, empCtrl.getById);

// Update employee by ID
router.put('/employees/:eid', [param('eid').isMongoId()], validate, empCtrl.update);

// Delete employee by ID
router.delete('/employees', [query('eid').isMongoId()], validate, empCtrl.remove);

module.exports = router;
