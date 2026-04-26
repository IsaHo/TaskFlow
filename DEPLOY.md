# راهنمای اجرا و دیپلوی TaskFlow

## اجرای محلی (Local)

### ۱. MongoDB Atlas رایگان بسازید
- به mongodb.com/atlas بروید → حساب رایگان بسازید
- Cluster رایگان M0 ایجاد کنید
- Database User بسازید (username/password)
- Network Access → Allow from anywhere (0.0.0.0/0)
- Connection String را کپی کنید

### ۲. تنظیم بک‌اند
```bash
cd server
cp .env.example .env
# فایل .env را ویرایش کنید:
# MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/taskflow
# JWT_SECRET=یک_رشته_تصادفی_قوی
```

### ۳. اجرای بک‌اند
```bash
cd server
npm install
npm run dev  # یا: node index.js
```

### ۴. اجرای فرانت‌اند
```bash
cd client
npm install
npm run dev
```

فرانت روی http://localhost:5173 و بک‌اند روی http://localhost:5000 اجرا می‌شود.

---

## دیپلوی آنلاین

### بک‌اند → Railway (رایگان)
1. railway.app → New Project → Deploy from GitHub
2. فقط پوشه `server` را انتخاب کنید
3. Environment Variables را اضافه کنید:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `JWT_EXPIRES_IN=7d`
   - `CLIENT_URL=https://your-vercel-app.vercel.app`
4. Deploy → URL بک‌اند را یادداشت کنید

### فرانت‌اند → Vercel (رایگان)
1. vercel.com → New Project → Import GitHub repo
2. Root Directory را `client` انتخاب کنید
3. Environment Variables:
   - `VITE_API_URL=https://your-railway-url.railway.app/api`
4. Deploy

---

## ساختار API

| Method | Endpoint | توضیح |
|--------|----------|-------|
| POST | /api/auth/register | ثبت‌نام |
| POST | /api/auth/login | ورود |
| GET | /api/auth/me | اطلاعات کاربر |
| GET | /api/tasks | لیست تسک‌ها (با فیلتر) |
| POST | /api/tasks | ایجاد تسک |
| PUT | /api/tasks/:id | ویرایش تسک |
| DELETE | /api/tasks/:id | حذف تسک |
| PATCH | /api/tasks/:id/toggle | تغییر وضعیت |
| GET | /api/tasks/stats | آمار کلی |
| GET | /api/tasks/upcoming | تسک‌های ددلاین نزدیک |
