# 🎓 Campus Complaint Tracking System

A full-stack web application that helps students report campus issues quickly and track their complaint status without needing any QR scanning workflow.

Built using React + Supabase for a modern campus support experience.

---

## 🚀 Problem Solved

Many campus issues go unnoticed because they are:
- recorded manually
- difficult to track
- hard for students to follow up on

This platform digitizes the complaint workflow so students can:
- submit complaints easily
- select the campus location
- track status using their complaint ID and roll number
- stay updated as the admin resolves the issue

Admins can:
- review all complaints
- change complaint status
- monitor open, in-progress, and resolved issues

---

## ⭐ Key Features

### 📝 Manual Complaint Submission
Students can submit complaints by filling out:
- location
- room number (if required)
- roll number
- complaint description
- category
- priority

This avoids the QR step and keeps the process simple and accessible.

---

### 🧠 AI-Inspired Category Detection
The app automatically suggests a category based on complaint text, including:
- Electrical
- Plumbing
- Cleanliness
- Infrastructure
- Others

---

### 🔐 Admin Dashboard
Admins can:
- view all submitted complaints
- update complaint status
- track progress by category and priority
- monitor overall dashboard statistics

Dashboard includes:
- total complaints
- open complaints
- in-progress complaints
- resolved complaints

---

### 📊 Complaint Tracking
Students can track a complaint by entering:
- roll number
- complaint ID

The system shows:
- location
- category
- priority
- current status
- last updated time

---

### 🔒 Data Handling
This project uses Supabase for backend storage and data management.

---

## 🛠️ Tech Stack

Frontend:
- React
- TypeScript
- Vite
- React Router

Backend:
- Supabase
- PostgreSQL database

---

## 📷 Project Flow

1. Student visits the app
2. Submits complaint form
3. Complaint is stored in Supabase
4. Admin reviews and updates status
5. Student tracks status with complaint ID

---

## 💡 Future Improvements
- email notifications
- image uploads for complaints
- admin analytics charts
- mobile-friendly refinements
- notifications for status changes

---

## 👨‍💻 Author

Built as a campus support and portfolio project.
