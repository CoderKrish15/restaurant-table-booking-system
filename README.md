# 🍽️ Restaurant Table Booking System

A full-stack Restaurant Table Booking System built using React, Node.js, Express.js, and MySQL. The application enables restaurant staff to efficiently manage reservations through a clean and intuitive interface with real-time toast notifications for user actions.

---

## 📖 Overview

Managing restaurant reservations manually can be time-consuming and error-prone. This application provides a digital solution that allows users to create, view, update, and delete table reservations while maintaining booking information in a MySQL database.

The system follows a full-stack architecture where the React frontend communicates with an Express.js backend through RESTful APIs, and all reservation data is stored in MySQL.

---

## ✨ Features

### Reservation Management

* ➕ Add new table reservations
* 📋 View all bookings in a structured table
* ✏️ Edit existing reservations
* ❌ Delete reservations
* 🔄 Real-time data updates

### User Experience

* 🔔 Toast notifications for successful actions
* ⚠️ Error notifications for failed operations
* 📱 Responsive user interface
* 🎨 Clean and modern design
* ⚡ Fast and interactive frontend experience

### Backend Features

* RESTful API architecture
* Express.js routing
* MySQL database integration
* CRUD operations support
* Environment variable configuration

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Vite
* CSS
* React Toastify (Toast Notifications)

### Backend

* Node.js
* Express.js

### Database

* MySQL

---

## 🏗️ System Architecture

```text
                            ┌─────────────┐
                            │    User     │
                            └──────┬──────┘
                                   │
                                   ▼
┌───────────────────────────────────────────────────┐
│                   Frontend Layer                  │
│                                                   │
│ React.js + Vite                                   │
│ • BookingForm                                     │
│ • BookingTable                                    │
│ • AddModal                                        │
│ • EditModal                                       │
│ • DeleteModal                                     │
│ • Toast Notifications                             │
└───────────────────────┬───────────────────────────┘
                        │ HTTP Requests (CRUD)
                        ▼
┌───────────────────────────────────────────────────┐
│                    Backend Layer                  │
│                                                   │
│ Node.js + Express.js                              │
│ • REST API Endpoints                              │
│ • Route Management                                │
│ • Database Connectivity                           │
└───────────────────────┬───────────────────────────┘
                        │ SQL Queries
                        ▼
┌───────────────────────────────────────────────────┐
│                    Database Layer                 │
│                                                   │
│ MySQL (rtbs_db)                                   │
│ • Reservation Records                             │
│ • Customer Details                                │
│ • Booking Information                             │
└───────────────────────────────────────────────────┘
```

---

## 📂 Project Structure

```text
restaurant-table-booking-system/
│
├── backend/
│   ├── routes/
│   │   └── bookings.js
│   ├── .gitignore
│   ├── db.js
│   ├── package-lock.json
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   │   ├── favicon.svg
│   │   └── icons.svg
│   │
│   ├── src/
│   │   ├── assets/
│   │   │   ├── hero.png
│   │   │   ├── react.svg
│   │   │   └── vite.svg
│   │   │
│   │   ├── components/
│   │   │   ├── AddModal.jsx
│   │   │   ├── BookingForm.jsx
│   │   │   ├── BookingTable.jsx
│   │   │   ├── DeleteModal.jsx
│   │   │   └── EditModal.jsx
│   │   │
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── .gitignore
│   ├── eslint.config.js
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   └── vite.config.js
│
├── database.sql
└── README.md
```

---

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/CoderKrish15/restaurant-table-booking-system.git
cd restaurant-table-booking-system
```

---

### 2. Create MySQL Database

Open MySQL and create a database:

```sql
CREATE DATABASE rtbs_db;
```

Import the provided SQL file:

```bash
mysql -u root -p rtbs_db < database.sql
```

---

### 3. Backend Setup

Navigate to the backend folder:

```bash
cd backend
npm install
```

Create a `.env` file:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=rtbs_db
PORT=5000
```

Start the backend server:

```bash
npm start
```

Backend URL:

```text
http://localhost:5000
```

---

### 4. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

---

## 🔌 API Endpoints

### Get All Reservations

```http
GET /api/bookings
```

### Create Reservation

```http
POST /api/bookings
```

### Update Reservation

```http
PUT /api/bookings/:id
```

### Delete Reservation

```http
DELETE /api/bookings/:id
```

---

## 🔔 Toast Notifications

The application uses toast notifications to improve user experience by providing instant feedback for user actions.

### Success Notifications

* Reservation added successfully
* Reservation updated successfully
* Reservation deleted successfully

### Error Notifications

* Failed to create reservation
* Failed to update reservation
* Failed to delete reservation

---

## 🎯 Learning Outcomes

This project demonstrates:

* Full-Stack Web Development
* React Component Architecture
* State Management
* REST API Integration
* CRUD Operations
* Express.js Routing
* MySQL Database Management
* Environment Variables
* Toast Notifications
* Git & GitHub Workflow

---

## 🔮 Future Enhancements

* User Authentication & Authorization
* Admin Dashboard
* Table Availability Tracking
* Search & Filter Reservations
* Booking Analytics
* Email Confirmation System
* Online Payment Integration
* Reservation History
* Customer Profiles

---

If you found this project useful, consider giving it a ⭐ on GitHub.
