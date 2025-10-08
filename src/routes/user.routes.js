const router = require('express').Router();
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const userCtrl = require('../controllers/user.controller');

// Signup route
router.post('/signup', [
  body('username').notEmpty(),
  body('email').isEmail(),
  body('password').isLength({ min: 6 })
], validate, userCtrl.signup);

// Login route
router.post('/login', [
  body('password').notEmpty(),
  body('email').optional().isEmail(),
  body('username').optional().notEmpty()
], validate, userCtrl.login);

module.exports = router;
