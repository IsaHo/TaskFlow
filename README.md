<div align="center">

# ✦ TaskFlow

### مدیریت هوشمند تسک‌ها با طراحی سه‌بعدی

[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://mongodb.com)
[![Three.js](https://img.shields.io/badge/Three.js-3D-000000?style=for-the-badge&logo=three.js&logoColor=white)](https://threejs.org)

</div>

---

## 🌌 پیش‌نمایش

یک اپلیکیشن مدیریت تسک کامل با پس‌زمینه سه‌بعدی انیمیشنی، طراحی **Glassmorphism** و تم تاریک/روشن.

---

## ✨ امکانات

| امکان | توضیح |
|-------|-------|
| 🌌 **پس‌زمینه ۳D** | ذرات شناور متصل به هم با Three.js و parallax effect |
| 🪟 **Glassmorphism** | کارت‌های شیشه‌ای با blur پس‌زمینه |
| 📋 **نمای لیست** | مدیریت تسک‌ها در قالب لیست |
| 🗂️ **نمای کانبان** | سه ستون: در انتظار / در حال انجام / انجام شده |
| 📊 **آمار لحظه‌ای** | تعداد کل، انجام‌شده، در انتظار، بحرانی |
| 📈 **Progress Bar** | نوار پیشرفت با درصد تکمیل |
| 🔔 **اعلان ددلاین** | هشدار تسک‌هایی که ددلاین نزدیک دارند |
| 🔍 **جستجو و فیلتر** | بر اساس وضعیت، اولویت، دسته‌بندی، ددلاین |
| 🌙 **تم دوگانه** | حالت تاریک و روشن |
| 🔐 **احراز هویت** | ثبت‌نام / ورود با JWT |

---

## 🛠️ تکنولوژی‌ها

### Frontend
- **React 18** — کتابخانه UI
- **Three.js** — انیمیشن‌های سه‌بعدی
- **Vite** — build tool سریع
- **React Router v6** — مسیریابی
- **Axios** — درخواست‌های HTTP
- **date-fns** — مدیریت تاریخ با locale فارسی

### Backend
- **Node.js + Express** — سرور REST API
- **MongoDB + Mongoose** — پایگاه داده
- **JWT** — احراز هویت
- **bcryptjs** — هش رمز عبور
- **node-cron** — وظایف زمان‌بندی‌شده

---

## 🚀 راه‌اندازی محلی

### پیش‌نیازها
- Node.js v18+
- MongoDB (local یا Atlas)

### نصب

```bash
# کلون کردن پروژه
git clone https://github.com/IsaHo/TaskFlow.git
cd TaskFlow

# نصب همه dependencies
cd server && npm install
cd ../client && npm install
```

### تنظیم Environment Variables

```bash
# در پوشه server یه فایل .env بساز
cp server/.env.example server/.env
```

فایل `server/.env` را با مقادیر واقعی پر کنید:

```env
PORT=5001
MONGODB_URI=mongodb://localhost:27017/taskflow
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

### اجرا

```bash
# ترمینال اول — سرور
cd server && npm run dev

# ترمینال دوم — کلاینت
cd client && npm run dev
```

اپ روی [http://localhost:5173](http://localhost:5173) اجرا می‌شود.

---

## 📁 ساختار پروژه

```
TaskFlow/
├── client/                  # React Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── ThreeBackground.jsx  # انیمیشن ۳D
│   │   │   ├── KanbanBoard.jsx      # نمای کانبان
│   │   │   ├── Navbar.jsx
│   │   │   ├── TaskCard.jsx
│   │   │   ├── TaskForm.jsx
│   │   │   ├── TaskFilters.jsx
│   │   │   └── DeadlineBanner.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── api/
│   │   │   └── axios.js
│   │   └── styles/
│   │       └── globals.css
│   └── package.json
│
└── server/                  # Node.js Backend
    ├── models/
    │   ├── User.js
    │   └── Task.js
    ├── routes/
    │   ├── auth.js
    │   └── tasks.js
    ├── middleware/
    │   └── auth.js
    ├── index.js
    └── package.json
```

---

## 🔌 API Endpoints

### احراز هویت
| متد | آدرس | توضیح |
|-----|------|-------|
| POST | `/api/auth/register` | ثبت‌نام کاربر جدید |
| POST | `/api/auth/login` | ورود به حساب |
| GET  | `/api/auth/me` | اطلاعات کاربر فعلی |

### تسک‌ها
| متد | آدرس | توضیح |
|-----|------|-------|
| GET    | `/api/tasks` | دریافت تسک‌ها با فیلتر |
| GET    | `/api/tasks/stats` | آمار کلی |
| GET    | `/api/tasks/upcoming` | تسک‌های ددلاین نزدیک |
| POST   | `/api/tasks` | ایجاد تسک |
| PUT    | `/api/tasks/:id` | ویرایش تسک |
| DELETE | `/api/tasks/:id` | حذف تسک |
| PATCH  | `/api/tasks/:id/toggle` | تغییر وضعیت |

---

## 🎨 اسکرین‌شات

> پس‌زمینه Three.js با ذرات متصل و parallax موس، کارت‌های glassmorphism، و تم تاریک نئون.

---

<div align="center">

ساخته شده با ❤️ توسط [IsaHo](https://github.com/IsaHo)

</div>
