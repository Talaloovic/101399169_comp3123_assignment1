# 🧩 COMP3123 – Assignment 1
### Author: **Talalovic Ababakar**
### Student ID: **101399169**
### Course: **Full Stack Development I (Node.js, MongoDB)**

---

## 🚀 Overview
This project is a simple RESTful API built using **Node.js**, **Express**, and **MongoDB Atlas**.  
It allows users to **sign up**, **log in**, and manage **employees** with full CRUD operations.  
User authentication is handled with **JWT**, and passwords are encrypted using **bcrypt**.

---

## ⚙️ Tech Stack
- **Node.js** + **Express.js**
- **MongoDB Atlas** with **Mongoose**
- **bcryptjs** for password hashing
- **jsonwebtoken** for authentication
- **dotenv** for environment variables
- **nodemon** for development

---

## 🧩 Setup Guide

### 1️⃣ Install Dependencies
```bash
npm install
```

### 2️⃣ Create `.env` File
```bash
PORT=3000
MONGO_URI=<your_mongodb_connection_string>
JWT_SECRET=mysecretkey
```

### 3️⃣ Run the Server
```bash
npm run dev
```
You should see:
```
✅ MongoDB connected
✅ Server running at http://localhost:3000
```

---

## 🧪 API Endpoints (Tested with `curl`)

### 👤 User Routes
**Sign Up**
```bash
curl -X POST http://localhost:3000/api/v1/user/signup -H "Content-Type: application/json" -d '{"username":"talalovic","email":"talalovic@example.com","password":"password123"}'
```

**Login**
```bash
curl -X POST http://localhost:3000/api/v1/user/login -H "Content-Type: application/json" -d '{"email":"talalovic@example.com","password":"password123"}'
```

---

### 👨‍💼 Employee Routes
**Create Employee**
```bash
curl -X POST http://localhost:3000/api/v1/emp/employees -H "Content-Type: application/json" -d '{"first_name":"Alice","last_name":"Johnson","email":"alice@example.com","position":"Designer","salary":85000,"department":"Design"}'
```

**Get All Employees**
```bash
curl -X GET http://localhost:3000/api/v1/emp/employees
```

**Get Employee by ID**
```bash
curl -X GET http://localhost:3000/api/v1/emp/employees/<employee_id>
```

**Update Employee**
```bash
curl -X PUT http://localhost:3000/api/v1/emp/employees/<employee_id> -H "Content-Type: application/json" -d '{"position":"Senior Designer","salary":95000}'
```

**Delete Employee**
```bash
curl -X DELETE "http://localhost:3000/api/v1/emp/employees?eid=<employee_id>"
```

---

---

## ✅ Summary
- Backend API for Users & Employees built successfully.  
- All 7 endpoints tested and verified via `curl`.  
- Secure authentication and cloud database connection.  

> **Status:** Completed and Functional 🎯
