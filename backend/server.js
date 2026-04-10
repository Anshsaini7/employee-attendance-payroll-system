const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const DATA_FILE = path.join(__dirname, 'data.json');

// Helper to read data
const readData = () => {
    if (!fs.existsSync(DATA_FILE)) {
        const initialData = {
            users: [
                { email: 'admin@system.com', password: 'admin123', name: 'Admin User', role: 'admin' }
            ],
            employees: [
                { id: '1', name: 'Ansh Saini', position: 'Software Engineer', salary: '85000', email: 'ansh@company.com', status: 'Active' },
                { id: '2', name: 'Yug Arora', position: 'Designer', salary: '70000', email: 'yug@company.com', status: 'Active' },
                { id: '3', name: 'Manya Gupta', position: 'Manager', salary: '95000', email: 'manya@company.com', status: 'Active' },
                { id: '4', name: 'Kashish Rana', position: 'Developer', salary: '80000', email: 'kashish@company.com', status: 'Active' }
            ],
            attendance: [
                { id: 'a1', employeeId: '1', date: new Date().toISOString().split('T')[0], status: 'Present', clockIn: '09:00 AM', clockOut: '-' }
            ],
            payroll: []
        };
        fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2));
        return initialData;
    }
    const data = fs.readFileSync(DATA_FILE);
    return JSON.parse(data);
};

// Helper to write data
const writeData = (data) => {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
};

// Auth Route (Simple for now)
app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;
    // In a real app, use database and bcrypt
    if (email === 'admin@system.com' && password === 'admin123') {
        return res.json({ token: 'admin-token', role: 'admin', user: { name: 'Admin User', email } });
    }
    res.status(401).json({ message: 'Invalid credentials' });
});

// Employees CRUD
app.get('/api/employees', (req, res) => {
    const data = readData();
    res.json(data.employees);
});

app.post('/api/employees', (req, res) => {
    const data = readData();
    const newEmployee = { ...req.body, id: Date.now().toString() };
    data.employees.push(newEmployee);
    writeData(data);
    res.status(201).json(newEmployee);
});

// Attendance Tracking
app.post('/api/attendance', (req, res) => {
    const data = readData();
    const { employeeId, date, status, clockIn, clockOut } = req.body;
    const newRecord = { id: Date.now().toString(), employeeId, date, status, clockIn, clockOut };
    data.attendance.push(newRecord);
    writeData(data);
    res.status(201).json(newRecord);
});

app.get('/api/attendance', (req, res) => {
    const data = readData();
    res.json(data.attendance);
});

// Payroll API
app.get('/api/payroll', (req, res) => {
    const data = readData();
    res.json(data.payroll);
});

// Report Download API
app.get('/api/report/performance', (req, res) => {
    const data = readData();
    let csvContent = "Metric,Value\n";
    csvContent += `Total Active Employees,${data.employees.length}\n`;
    const presentCount = data.attendance.filter(a => a.status === 'Present').length;
    csvContent += `Total Present Days Logged,${presentCount}\n`;
    const totalSalary = data.employees.reduce((acc, current) => acc + parseInt(current.salary || 0), 0) / 12;
    csvContent += `Monthly Estimated Payroll,Rs. ${totalSalary.toFixed(2)}\n`;
    
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="performance_report.csv"');
    res.status(200).send(csvContent);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
