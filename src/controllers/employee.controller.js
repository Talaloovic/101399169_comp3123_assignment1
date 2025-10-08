const Employee = require('../models/Employee');

// List all employees
exports.list = async (req, res) => {
  const employees = await Employee.find();
  res.status(200).json(employees);
};

// Create a new employee
exports.create = async (req, res) => {
  try {
    const emp = await Employee.create(req.body);
    res.status(201).json({
      message: 'Employee created successfully.',
      employee_id: emp._id
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get employee by ID
exports.getById = async (req, res) => {
  try {
    const emp = await Employee.findById(req.params.eid);
    if (!emp) return res.status(404).json({ message: 'Employee not found' });
    res.status(200).json(emp);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update employee by ID
exports.update = async (req, res) => {
  try {
    await Employee.findByIdAndUpdate(req.params.eid, req.body);
    res.status(200).json({ message: 'Employee details updated successfully.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete employee by ID
exports.remove = async (req, res) => {
  try {
    await Employee.findByIdAndDelete(req.query.eid);
    res.status(200).json({ message: 'Employee deleted successfully.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
