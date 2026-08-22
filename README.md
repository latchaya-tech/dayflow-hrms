# Dayflow HRMS — Master Monorepo

> **Every workday, perfectly aligned.**  
> *Odoo x NMIT Hackathon — Round 1 Master Build*

Dayflow is an enterprise role-based Human Resource Management System (HRMS) built with **Spring Boot 3 (Java 17)**, **MySQL**, **React**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

---

## 📁 Repository Structure

```
dayflow-hrms/
├── frontend/             # React + TypeScript + Vite + Tailwind CSS + Recharts
├── backend/              # Spring Boot + Java 17 + Spring Security + JWT + MySQL
└── README.md             # Project documentation & execution guide
```

---

## 🚀 Quick Start Guide

### Prerequisites
- **Java 17** (Temurin-17 or OpenJDK 17)
- **Maven 3.8+** (or use Maven `mvn.cmd` in `C:\tools\apache-maven-3.9.9\bin\mvn.cmd`)
- **MySQL 8.0** running locally on port `3306`
- **Node.js 18+** & `npm`

---

### 1. Database Setup
Create a MySQL database named `dayflow_db`:
```sql
CREATE DATABASE IF NOT EXISTS dayflow_db;
```
*(Default credentials in `backend/src/main/resources/application.properties`: user `root`, password `root` or `password` - updated dynamically).*

---

### 2. Backend Startup (Spring Boot)
Navigate to `backend/` and run Maven spring-boot:
```bash
cd backend
mvn spring-boot:run
```
- Server starts on `http://localhost:8080`
- Database tables (`users`, `employees`, `attendance`, `leave_requests`) are automatically created.
- **Automatic Data Seeding**: Initialized on startup with 1 Admin account, 5 Employee accounts, 14 days of attendance history, leave requests, and salary structures.

---

### 3. Frontend Startup (Vite React TS)
Navigate to `frontend/` and run:
```bash
cd frontend
npm install
npm run dev
```
- Client runs on `http://localhost:5173`

---

## 🔑 Pre-seeded Demo Credentials

| Role | Email | Password | Employee ID |
| :--- | :--- | :--- | :--- |
| **Admin / HR** | `admin@dayflow.com` | `AdminPass123!` | `ADM-001` |
| **Employee** | `alex.dev@dayflow.com` | `UserPass123!` | `EMP-1001` |
| **Employee** | `sarah.j@dayflow.com` | `UserPass123!` | `EMP-1002` |
| **Employee** | `david.v@dayflow.com` | `UserPass123!` | `EMP-1003` |

---

## 🌟 Key Features
- **JWT Authentication & Authorization** (Self-issued JWT with BCrypt password hashing)
- **Role-Based Dashboards & Protected Routes** (Employee vs Admin/HR portals)
- **Employee Profile Management** (Personal, Job, Salary breakdown, Whitelisted edit rules)
- **Attendance Tracker** (Self-service Check-In / Check-Out, auto-status derivation)
- **Leave Approval Workflow** (Leave applications, Admin approval/rejection, attendance status sync)
- **Payroll Visibility** (Read-only for employees, editable breakdown for HR Admin)
- **Admin Analytics Dashboard** (Recharts pie charts & weekly attendance bar graphs)
- **Dark Mode Support** (Tailwind dark mode + localStorage persistence)
