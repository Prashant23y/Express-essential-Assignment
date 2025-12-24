const employeeModel = require("../models/employeeModel");

const getAllEmployees = (req, res) => {
  const employees = employeeModel.getAllEmployees();
  res.status(200).json(employees);
};

const addEmployee = (req, res) => {
  const { name, position, department, salary } = req.body;
  if (!name || !position || !department || !salary) {
    return res.status(400).json({ error: "All fields are required" });
  }
  const newEmp = employeeModel.addEmployee({
    name,
    position,
    department,
    salary,
  });
  res.status(201).json(newEmp);
};

const updateEmployee = (req, res) => {
  const updates = req.body;
  const updated = employeeModel.updateEmployee(req.params.id, updates);
  if (!updated) return res.status(404).json({ error: "Employee not found" });
  res.status(200).json(updated);
};

const deleteEmployee = (req, res) => {
  const deleted = employeeModel.deleteEmployee(req.params.id);
  if (!deleted) return res.status(404).json({ error: "Employee not found" });
  res.status(200).json({ message: "Employee deleted", deleted });
};

module.exports = {
  getAllEmployees,
  addEmployee,
  updateEmployee,
  deleteEmployee,
};
