import express from "express";
import cors from "cors";
import bodyParser from "body-parser";

const app = express();
app.use(cors());
app.use(bodyParser.json());

// In-memory database (array)
let employees = [];

// ➕ Add Employee
app.post("/api/employees/add", (req, res) => {
  const { EmployeeName, EmployeeID, Designation, Department, JoiningDate } = req.body;

  if (employees.find((e) => e.EmployeeID === EmployeeID)) {
    return res.status(400).json({ message: "EmployeeID already exists!" });
  }

  employees.push({ EmployeeName, EmployeeID, Designation, Department, JoiningDate });
  res.json({ message: "Employee added successfully!" });
});

// 🔍 Search Employee
app.get("/api/employees/search/:id", (req, res) => {
  const emp = employees.find((e) => e.EmployeeID === req.params.id);
  if (!emp) return res.status(404).json({ message: "Employee not found!" });
  res.json(emp);
});

// ✏️ Update Employee
app.put("/api/employees/update/:id", (req, res) => {
  const emp = employees.find((e) => e.EmployeeID === req.params.id);
  if (!emp) return res.status(404).json({ message: "Employee not found!" });

  emp.Designation = req.body.Designation;
  res.json({ message: "Designation updated successfully!", emp });
});

// ❌ Delete Employee
app.delete("/api/employees/delete/:id", (req, res) => {
  const index = employees.findIndex((e) => e.EmployeeID === req.params.id);
  if (index === -1) return res.status(404).json({ message: "Employee not found!" });

  employees.splice(index, 1);
  res.json({ message: "Employee deleted successfully!" });
});

// 📋 View All Employees
app.get("/api/employees/all", (req, res) => {
  res.json(employees);
});

const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
