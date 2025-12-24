const express = require("express");
const router = express.Router();
const employeeController = require("../controllers/employeeController");
const roleCheck = require("../middlewares/roleCheckMiddleware");

// All roles can view
router.get("/employees", employeeController.getAllEmployees);

// Admin only
router.post("/employees", roleCheck("admin"), employeeController.addEmployee);
router.delete(
  "/employees/:id",
  roleCheck("admin"),
  employeeController.deleteEmployee
);

// Admin & HR can update
router.put(
  "/employees/:id",
  roleCheck("admin", "hr"),
  employeeController.updateEmployee
);

module.exports = router;
