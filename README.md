<div align="center">

<br/>

# ✦ TaskFlow

<br/>

[![Live Demo](https://img.shields.io/badge/🌐_Live_Demo-Visit_Site-6366f1?style=for-the-badge)](https://client-umber-two-97.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-IsaHo/TaskFlow-181717?style=for-the-badge&logo=github)](https://github.com/IsaHo/TaskFlow)

<br/>

![React](https://img.shields.io/badge/React_18-61DAFB?style=flat-square&logo=react&logoColor=black)
![Three.js](https://img.shields.io/badge/Three.js-000000?style=flat-square&logo=three.js&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000?style=flat-square&logo=vercel)

<br/>

</div>

---

<!-- ───────────────────────── ENGLISH ───────────────────────── -->

<details open>
<summary><b>🇬🇧 English</b></summary>

<br/>

## About

TaskFlow is a full-stack Persian task management app with a stunning 3D animated background, **Glassmorphism** UI, and a **Kanban board**. Built with React, Three.js, Node.js, and MongoDB.

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🌌 **3D Background** | Animated particle network built with Three.js + mouse parallax |
| 🪟 **Glassmorphism UI** | Frosted-glass cards with backdrop blur |
| 🗂️ **Kanban Board** | Drag tasks across 3 columns: Todo → In Progress → Done |
| 📊 **Live Stats** | Real-time counters with animated neon glow |
| 📈 **Progress Bar** | Visual completion percentage |
| 🔔 **Deadline Alerts** | Notifications for tasks due within 24 hours |
| 🔍 **Search & Filter** | Filter by status, priority, category, deadline |
| 🌙 **Dark / Light Theme** | Persistent theme toggle |
| 🔐 **JWT Auth** | Secure register & login |

## 🛠️ Tech Stack

**Frontend:** React 18 · Three.js · React Router v6 · Axios · Vite · date-fns (Persian locale)

**Backend:** Node.js · Express · MongoDB · Mongoose · JWT · bcryptjs

## 🚀 Local Setup

```bash
git clone https://github.com/IsaHo/TaskFlow.git
cd TaskFlow

cd server && npm install
cd ../client && npm install

cp server/.env.example server/.env
# Fill in your MongoDB URI and JWT secret

# Terminal 1
cd server && npm run dev

# Terminal 2
cd client && npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## ⚙️ Environment Variables

```env
PORT=5001
MONGODB_URI=mongodb://localhost:27017/taskflow
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

## 📁 Project Structure

```
TaskFlow/
├── client/
│   └── src/
│       ├── components/
│       │   ├── ThreeBackground.jsx   ← 3D animation
│       │   ├── KanbanBoard.jsx       ← Kanban view
│       │   ├── Navbar.jsx
│       │   ├── TaskCard.jsx
│       │   ├── TaskForm.jsx
│       │   └── TaskFilters.jsx
│       └── pages/
│           ├── Dashboard.jsx
│           ├── Login.jsx
│           └── Register.jsx
└── server/
    ├── models/        ← User, Task schemas
    ├── routes/        ← auth, tasks
    ├── middleware/    ← JWT auth
    └── index.js
```

## 🔌 API Reference

```
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/me

GET    /api/tasks               query: search, status, priority, category, deadline, sort
POST   /api/tasks
PUT    /api/tasks/:id
DELETE /api/tasks/:id
PATCH  /api/tasks/:id/toggle
GET    /api/tasks/stats
GET    /api/tasks/upcoming
```

## 🚢 Deploy

| Service | Purpose | Cost |
|---------|---------|------|
| [Vercel](https://vercel.com) | Frontend + Backend | Free |
| [MongoDB Atlas](https://mongodb.com/atlas) | Database | Free |

</details>

---

<!-- ───────────────────────── PERSIAN ───────────────────────── -->

<details>
<summary><b>🇮🇷 فارسی</b></summary>

<br/>

<div dir="rtl">

## درباره پروژه

TaskFlow یک اپلیکیشن مدیریت تسک فارسی است با پس‌زمینه سه‌بعدی انیمیشنی، طراحی **Glassmorphism** و نمای **Kanban**. ساخته شده با React، Three.js، Node.js و MongoDB.

## ✨ امکانات

| امکان | توضیح |
|-------|-------|
| 🌌 **پس‌زمینه ۳D** | ذرات شناور متصل با Three.js و parallax موس |
| 🪟 **طراحی شیشه‌ای** | کارت‌های Glassmorphism با blur پس‌زمینه |
| 🗂️ **نمای Kanban** | سه ستون: در انتظار ← در حال انجام ← انجام شده |
| 📊 **آمار لحظه‌ای** | شمارنده‌های زنده با افکت نئون |
| 📈 **نوار پیشرفت** | درصد تکمیل تسک‌ها |
| 🔔 **هشدار ددلاین** | اعلان تسک‌هایی که ددلاین نزدیک دارند |
| 🔍 **جستجو و فیلتر** | فیلتر بر اساس وضعیت، اولویت، دسته‌بندی، ددلاین |
| 🌙 **تم تاریک/روشن** | ذخیره خودکار تنظیمات |
| 🔐 **احراز هویت JWT** | ثبت‌نام و ورود امن |

## 🛠️ تکنولوژی‌ها

**فرانت‌اند:** React 18 · Three.js · React Router v6 · Axios · Vite · date-fns با locale فارسی

**بک‌اند:** Node.js · Express · MongoDB · Mongoose · JWT · bcryptjs

## 🚀 راه‌اندازی محلی

```bash
git clone https://github.com/IsaHo/TaskFlow.git
cd TaskFlow

cd server && npm install
cd ../client && npm install

cp server/.env.example server/.env
# فایل .env را با مقادیر واقعی پر کنید

# ترمینال اول
cd server && npm run dev

# ترمینال دوم
cd client && npm run dev
```

سپس به [http://localhost:5173](http://localhost:5173) بروید.

## ⚙️ متغیرهای محیطی

```env
PORT=5001
MONGODB_URI=mongodb://localhost:27017/taskflow
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

## 📁 ساختار پروژه

```
TaskFlow/
├── client/
│   └── src/
│       ├── components/
│       │   ├── ThreeBackground.jsx   ← انیمیشن ۳D
│       │   ├── KanbanBoard.jsx       ← نمای کانبان
│       │   ├── Navbar.jsx
│       │   ├── TaskCard.jsx
│       │   ├── TaskForm.jsx
│       │   └── TaskFilters.jsx
│       └── pages/
│           ├── Dashboard.jsx
│           ├── Login.jsx
│           └── Register.jsx
└── server/
    ├── models/        ← مدل‌های User و Task
    ├── routes/        ← مسیرهای auth و tasks
    ├── middleware/    ← احراز هویت JWT
    └── index.js
```

## 🔌 API

```
POST   /api/auth/register       ← ثبت‌نام
POST   /api/auth/login          ← ورود
GET    /api/auth/me             ← اطلاعات کاربر

GET    /api/tasks               ← لیست تسک‌ها
POST   /api/tasks               ← ایجاد تسک
PUT    /api/tasks/:id           ← ویرایش تسک
DELETE /api/tasks/:id           ← حذف تسک
PATCH  /api/tasks/:id/toggle    ← تغییر وضعیت
GET    /api/tasks/stats         ← آمار کلی
GET    /api/tasks/upcoming      ← ددلاین نزدیک
```

## 🚢 دیپلوی

| سرویس | کاربرد | هزینه |
|-------|--------|-------|
| [Vercel](https://vercel.com) | فرانت‌اند + بک‌اند | رایگان |
| [MongoDB Atlas](https://mongodb.com/atlas) | پایگاه داده | رایگان |

</div>
</details>

---

<div align="center">

Made with ❤️ by [IsaHo](https://github.com/IsaHo)

⭐ If you liked this project, give it a star!

</div>
