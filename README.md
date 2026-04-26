<div align="center">

<br/>

# ✦ TaskFlow

**مدیریت هوشمند تسک‌ها با طراحی سه‌بعدی**

<br/>

[![Live Demo](https://img.shields.io/badge/🌐_Live_Demo-Visit_Site-6366f1?style=for-the-badge)](https://client-umber-two-97.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-IsaHo/TaskFlow-181717?style=for-the-badge&logo=github)](https://github.com/IsaHo/TaskFlow)

<br/>

![React](https://img.shields.io/badge/React_18-61DAFB?style=flat-square&logo=react&logoColor=black)
![Three.js](https://img.shields.io/badge/Three.js-000000?style=flat-square&logo=three.js&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)

<br/>

</div>

---

## 🌌 درباره پروژه

TaskFlow یک اپلیکیشن مدیریت تسک فارسی با رابط کاربری مدرن است. پس‌زمینه سه‌بعدی انیمیشنی با **Three.js**، طراحی **Glassmorphism**، و نمای **Kanban** این پروژه را از سایرین متمایز می‌کند.

---

## ✨ امکانات

<table>
<tr>
<td width="50%">

**🎨 طراحی**
- پس‌زمینه ۳D با ذرات شناور و parallax موس
- طراحی Glassmorphism (شیشه‌ای)
- تم تاریک / روشن
- انیمیشن‌های نرم و روان
- رابط کاربری کاملاً فارسی (RTL)

</td>
<td width="50%">

**⚡ امکانات**
- نمای لیست و Kanban
- فیلتر و جستجوی پیشرفته
- اولویت‌بندی و دسته‌بندی
- مدیریت ددلاین با هشدار
- نوار پیشرفت با درصد
- آمار لحظه‌ای

</td>
</tr>
</table>

---

## 🛠️ تکنولوژی‌ها

### Frontend
| ابزار | نسخه | کاربرد |
|-------|------|--------|
| React | 18 | فریم‌ورک UI |
| Three.js | latest | انیمیشن ۳D |
| React Router | v6 | مسیریابی |
| Axios | latest | HTTP requests |
| Vite | 5 | Build tool |
| date-fns | v3 | مدیریت تاریخ فارسی |

### Backend
| ابزار | نسخه | کاربرد |
|-------|------|--------|
| Node.js + Express | 4.18 | REST API |
| MongoDB + Mongoose | 8 | پایگاه داده |
| JWT | latest | احراز هویت |
| bcryptjs | latest | هش رمز عبور |

---

## 🚀 راه‌اندازی محلی

```bash
# کلون کردن
git clone https://github.com/IsaHo/TaskFlow.git
cd TaskFlow

# نصب dependencies
cd server && npm install
cd ../client && npm install

# تنظیم متغیرهای محیطی
cp server/.env.example server/.env
# فایل .env را با مقادیر واقعی پر کنید

# اجرا
# ترمینال ۱
cd server && npm run dev

# ترمینال ۲
cd client && npm run dev
```

سپس به [http://localhost:5173](http://localhost:5173) بروید.

---

## ⚙️ متغیرهای محیطی

```env
PORT=5001
MONGODB_URI=mongodb://localhost:27017/taskflow
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

---

## 📁 ساختار پروژه

```
TaskFlow/
├── client/                      # React Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── ThreeBackground.jsx   ← انیمیشن ۳D
│   │   │   ├── KanbanBoard.jsx       ← نمای کانبان
│   │   │   ├── Navbar.jsx
│   │   │   ├── TaskCard.jsx
│   │   │   ├── TaskForm.jsx
│   │   │   └── TaskFilters.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   └── styles/
│   │       └── globals.css
│   └── package.json
│
└── server/                      # Node.js Backend
    ├── models/
    │   ├── User.js
    │   └── Task.js
    ├── routes/
    │   ├── auth.js
    │   └── tasks.js
    ├── middleware/
    │   └── auth.js
    └── index.js
```

---

## 🔌 API Endpoints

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

---

## 🚢 دیپلوی

| سرویس | کاربرد | هزینه |
|-------|--------|-------|
| [Vercel](https://vercel.com) | Frontend | رایگان |
| [Railway](https://railway.app) | Backend | رایگان |
| [MongoDB Atlas](https://mongodb.com/atlas) | Database | رایگان |

---

<div align="center">

ساخته شده با ❤️ توسط [IsaHo](https://github.com/IsaHo)

⭐ اگه پروژه رو پسندیدی، ستاره بذار!

</div>
