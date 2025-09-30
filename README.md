# Bus Rental Management Web Application (MERN Stack)

## 📑 Table of Contents
- [Project Overview](#project-overview)
- [Features](#features)
- [User Roles](#user-roles)
- [Installation](#installation)
- [Usage](#usage)
- [Deployment](#deployment)
- [Technologies Used](#technologies-used)
- [License](#license)

---

## 🚍 Project Overview
The **Bus Rental Management Web Application** is built with the **MERN stack** (MongoDB, Express.js, React.js, Node.js).  
It is designed to provide smooth online bus rental services with an **intuitive interface** and **role-based access control**.

- **Users** can browse, filter, and book buses.  
- **Admins** manage buses, drivers, bookings, and user feedback.  
- **Drivers** can view the buses assigned to them.

---

## ✨ Features
- 🔑 **JWT-based authentication & authorization** (User, Admin, Driver).
- 🚌 Browse buses with **images, features, capacity, price/km, and source-destination filtering**.
- 📅 Book one or multiple buses with **trip distance & price calculation**.
- 📊 **Admin Dashboard** for managing buses, drivers, bookings, and feedback.
- 🚐 **Driver Dashboard** to view assigned buses.
- 📱 Responsive UI with modern design (external CSS).
- 🗄️ Database persistence with **MongoDB Atlas**.
- ⚙️ Backend REST API with **Express.js**.

---

## 👥 User Roles

### 👤 User (Customer)
- Register/login securely.
- Browse & filter available buses.
- Book buses with customized trip details.
- View booking history.
- Submit feedback.

### 🛠️ Admin
- Manage buses: add, update, delete, assign drivers.
- Manage drivers: add, update, list drivers.
- View all bookings with status update capability (pending, confirmed, canceled).
- View & manage user feedback.
- Assign drivers to booked buses.
- Role-based secure access.

### 🚍 Driver
- Register/login.
- View buses assigned by admins.
- Track bus availability status.

---

## ⚙️ Installation

### 1. Clone the repository
```bash
git clone https://github.com/saran-27s/BUS_RENTAL_MANAGEMENT.git
cd BUS_RENTAL_MANAGEMENT
```

---

### 2. Backend Setup
Navigate to backend folder:
```bash
cd backend
```

Install dependencies:
```bash
npm install
```

Create a `.env` file:
```text
MONGODB_URI=your_mongodb_connection_uri
JWT_SECRET=your_jwt_secret_key
PORT=5000
FRONTEND_URL=http://localhost:3000
```

(Optional) Seed the database:
```bash
node seed-enhanced-data.js
```

Start backend server (dev mode):
```bash
npm run dev
```

---

### 3. Frontend Setup
Navigate to frontend folder:
```bash
cd ../frontend
```

Install dependencies:
```bash
npm install
```

Create a `.env` file:
```text
REACT_APP_API_URL=http://localhost:5000
```

Start React development server:
```bash
npm start
```

---

## ▶️ Usage
- Access app: [http://localhost:3000](http://localhost:3000)
- Register as **user/admin/driver** or login using seeded accounts:
  - **Admin Login** → `admin@busrental.com / admin123`
  - Drivers & users also registered via seed script
- **Admin Panel** → manage buses, drivers, bookings
- **Drivers** → view assigned buses
- **Users** → book buses & provide feedback

---

## 🚀 Deployment
- **Frontend** → Netlify / Vercel
- **Backend** → Render / Heroku / Any cloud provider
- **Database** → MongoDB Atlas (recommended)

> ⚡ Remember to configure environment variables on your hosting platform  
> Update frontend `REACT_APP_API_URL` accordingly.

---

## 🛠️ Technologies Used
- **Frontend**: React.js, React Router, React Hook Form, Axios  
- **Backend**: Node.js, Express.js, JWT, Bcryptjs, Multer  
- **Database**: MongoDB, Mongoose  
- **Styling**: External CSS (no Tailwind/Material UI)  
- **Deployment**: Netlify (frontend), Render/Heroku (backend), MongoDB Atlas  

---

