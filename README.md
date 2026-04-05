# Finance Data Processing and Access Control Backend

## 🚀 Objective

This project is a backend system for managing financial records with role-based access control and dashboard analytics.

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* MongoDB + Mongoose
* JWT Authentication
* Zod Validation

---

## 🔐 Features

### 👤 Authentication & Roles

* User registration and login
* JWT-based authentication
* Role-based access control (Viewer, Analyst, Admin)

### 💰 Financial Records

* Create, read, update, delete records
* Fields:

  * amount
  * type (income/expense)
  * category
  * date
  * note

### 📊 Dashboard APIs

* Total income
* Total expense
* Net balance
* Category-wise breakdown
* Monthly trends

### 🔍 Filtering & Pagination

* Filter by type, category, date range
* Pagination support

### 🛡️ Validation & Error Handling

* Input validation using Zod
* Global error handling

---

## 📡 API Endpoints

### Auth

* POST /api/auth/register
* POST /api/auth/login

### Records

* POST /api/records
* GET /api/records
* PUT /api/records/:id
* DELETE /api/records/:id

### Dashboard

* GET /api/dashboard
* GET /api/dashboard/categories
* GET /api/dashboard/trends

---

## ⚙️ Setup Instructions

```bash
npm install
npm run dev
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/finance_db
JWT_SECRET=your_secret_key
```

---

## 🧠 Design Decisions

* Used role-based middleware for access control
* Aggregation pipelines for dashboard analytics
* Modular folder structure for scalability
* Validation layer for clean API contracts

---

## ✨ Optional Enhancements Implemented

* Pagination
* Validation (Zod)
* Error handling middleware

---

## 📌 Notes

This project focuses on backend architecture, clarity, and scalability rather than production-level deployment.
