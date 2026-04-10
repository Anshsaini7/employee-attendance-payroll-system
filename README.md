# Employee Attendance & Payroll Management System (EMS)
## Academic Project Documentation

### 📌 1. Project Objective
The primary objective of this project is to design and develop a comprehensive web-based platform that automates the management of employee records, daily attendance tracking, and monthly payroll calculation. This system acts as a digital HR manager, eliminating manual paperwork, drastically reducing human calculation errors, and providing a centralized dashboard for straightforward administration.

### 🎯 2. Scope & Practical Use Case
This application is designed as a functional Human Resource Management System (HRMS) ideally suited for small businesses, startups, or educational institutions. 
Instead of relying on disconnected spreadsheets or physical paper ledgers, this software evaluates an employee's predefined base salary and automatically calculates their final payout dynamically based on the exact number of days they were recorded as "Present" during the current month.

### ⚙️ 3. System Modules & Features
The project is divided into four distinct, interconnected architectural modules:
1. **Admin Dashboard (Analytics Module):** A centralized hub displaying real-time, digestible statistics—Total Active Employees, Daily Attendance Rates, and Monthly Estimated Financial Payroll overheads.
2. **Employee Directory (CRUD Module):** Allows the administrator to fully manage the workforce. They can easily Create, Read, Update, and Delete detailed employee profiles including tracking their specific job roles, emails, and base salaries.
3. **Attendance Tracker (Monitoring Module):** A straightforward daily logging interface built to historically record whether staff members are Present, Absent, or on Leave for any given calendar date.
4. **Payroll Ledger (Financial Calculation Engine):** An automated module that mathematically processes payroll. It automatically calculates the *Base Salary* divided by total active business days, multiplied by the employee's specifically logged *Present Days*, to output a mathematically precise *Payable Salary*.

### 💻 4. Technology Stack & Software Architecture
This project implements a modern **Full-Stack JavaScript Architecture**, effectively dividing the codebase into a dedicated Client-side and Server-side.

**Frontend (Client-Side Interface):**
- **React.js & Vite:** Chosen for its component-based architecture. React ensures that the User Interface is highly modular, easily maintainable, and extremely responsive without requiring full browser page reloads. Vite was utilized as the build tool for lightning-fast compilation.
- **JavaScript (JSX):** The primary scripting language used to bind data to HTML logic and seamlessly manage component states.
- **CSS3 (Glassmorphism & UX):** The interface abandons standard generic templates and is entirely custom-styled from the ground up using advanced CSS techniques. It utilizes an aesthetically modern "frosted glass" layered design with gradients, drop-shadows, and micro-animations to deliver a smooth, premium user experience.

**Backend (Server-Side Logic):**
- **Node.js:** Acts as the backend execution runtime environment, enabling high-performance, asynchronous, event-driven operations.
- **Express.js:** A robust web framework utilized to construct and expose the **RESTful API endpoints** (handling operations like `GET` and `POST`) that intercept data requests originating from the React frontend.
- **Local JSON Data Persistence (Database Alternative):** To ensure the application remains highly portable, lightweight, and incredibly easy to run for academic demonstration purposes, native filesystem operations (`fs`) are utilized. State is dynamically read from and written directly to a local `data.json` file. This smartly mimics the behavior of a NoSQL database (such as MongoDB) via structured arrays without requiring the faculty to configure external SQL servers or database docker containers.

### 📥 5. Execution Steps (For Faculty / Evaluators)
To properly launch and evaluate this project environment locally:

1. **Prerequisites:** Ensure `Node.js` is installed on your local machine.
2. **Install Dependencies (First Time Only):**
   - Navigate into the `backend` folder and run `npm install`.
   - Navigate into the `frontend` folder and run `npm install`.
3. **Start the Application:**
   - Open a terminal in the **root folder** of the project.
   - Run the single command: `npm run dev`
   - A custom execution script (`run.js`) will securely spin up both the backend API (Port 5000) and the frontend Vite UI simultaneously, entirely bypassing any Windows path bugs!
   - Your default web browser will automatically open the application at `http://localhost:5173`. You're ready to start managing!
