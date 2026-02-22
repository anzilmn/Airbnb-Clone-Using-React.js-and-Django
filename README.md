# 🏠 Full-Stack Airbnb Clone (React + Django)

A premium, high-performance vacation rental platform built to demonstrate complex full-stack architecture, real-time data handling, and modern UI/UX principles.

![React](https://img.shields.io/badge/Frontend-React.js-blue?style=for-the-badge&logo=react)
![Django](https://img.shields.io/badge/Backend-Django_DRF-green?style=for-the-badge&logo=django)
![Tailwind](https://img.shields.io/badge/Styling-Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css)

---

## 🚀 Key Features

### 📅 Advanced Booking Engine
Implemented a custom backend algorithm to handle **date-range conflicts**. The system validates incoming booking requests against existing database records to ensure zero overlapping stays.

### 🔍 Dynamic Discovery & Filtering
The discovery bar is fully integrated with the Django backend. Categories are generated dynamically based on active database listings, ensuring the UI is always in sync with available inventory.

### 🔐 Secure User Authentication
Built using **JWT (JSON Web Tokens)**. Users can safely register, login, and manage their personal "My Trips" dashboard and favorites.

### 🎨 Premium UI/UX
Designed with a "Mobile-First" approach using **Tailwind CSS** and **Lucide Icons** to replicate the signature Airbnb 2026 glassmorphism aesthetic.

---

## 🛠️ Tech Stack

**Frontend:**
* **React.js (Vite)** - State management & Component-based UI.
* **Tailwind CSS** - Modern, responsive styling.
* **Lucide React** - High-quality vector iconography.

**Backend:**
* **Django REST Framework (DRF)** - Robust API architecture.
* **Python** - Server-side logic.
* **PostgreSQL/SQLite** - Relational data management.

---

## 🏗️ System Architecture



1. **Client:** React frontend sends requests with JWT tokens in the header.
2. **API:** Django REST Framework handles routing and permission checks.
3. **Logic:** Custom Python services validate booking availability.
4. **Database:** Persists Listings, Users, Bookings, and Reviews.

---

## 🏁 Getting Started

### 1. Clone the repo
```bash
git clone [https://github.com/anzilmn/Airbnb-Clone-Using-React.js-and-Django.git](https://github.com/anzilmn/Airbnb-Clone-Using-React.js-and-Django.git)
cd airbnb-clone



2. Backend Setup
Bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows use `venv\Scripts\activate`
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver



3. Frontend Setup
Bash
cd frontend
npm install
npm run dev
