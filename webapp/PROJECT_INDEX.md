# 🗂️ پروژه Pantask - نقشه کامل فایلها

> **پروژه:** Pantask (سامانه مدیریت وظایف)  
> **تاریخ ایندکس‌کردن:** 28 خرداد 1405  
> **نوع پروژه:** React + TypeScript + Vite + Express

---

## 📑 فهرست مطالب

1. [نقشه کامل فایلها](#نقشه-کامل-فایلها)
2. [توضیح تفصیلی هر فایل](#توضیح-تفصیلی-هر-فایل)

---

## 📁 نقشه کامل فایلها

### 🏗️ ریشه پروژه (Root Level)
```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📄 package.json                    فایل تنظیمات npm و وابستگی‌ها
📄 tsconfig.json                   تنظیمات TypeScript
📄 vite.config.ts                  تنظیمات بیلد‌کننده Vite
📄 wrangler.jsonc                  تنظیمات Cloudflare Workers
📄 ecosystem.config.cjs            تنظیمات PM2 برای استقرار
📄 index.html                       صفحه HTML اصلی
📄 README.md                        نوشتار توضیحی پروژه
🗂️  .git/                          فیلدهای git
🗂️  .gitignore                     فایل‌های نادیده‌گیر git
🗂️  node_modules/                  وابستگی‌های نصب‌شده (خودکار)
🗂️  data/                          پایگاه داده و داده‌های ثابت
🗂️  public/                        فایل‌های استاتیک (خالی)
🗂️  server/                        سرور بک‌اند (Express)
🗂️  src/                           کد منبع فرانت‌اند (React)
```

---

### 📂 پوشه src/ (کد فرانت‌اند React)
```
src/
├── 📄 App.tsx                      رایوت اصلی اپلیکیشن
├── 📄 main.tsx                     نقطه ورود اپلیکیشن
├── 📄 types.ts                     تعریف‌های TypeScript عمومی
│
├── 📁 components/                  کامپوننت‌های React
│   ├── 📄 Layout.tsx               طرح‌بندی کلی صفحه
│   ├── 📄 Sidebar.tsx              نوار کناری ناوبری
│   ├── 📄 TopNav.tsx               نوار بالایی هدر
│   ├── 📄 Dashboard.tsx            صفحه داشبورد اصلی
│   ├── 📄 TaskList.tsx             لیست وظایف
│   ├── 📄 TaskForm.tsx             فرم ایجاد/ویرایش وظیفه
│   ├── 📄 TaskDetail.tsx           جزئیات وظیفه
│   ├── 📄 AdminPanel.tsx           پنل مدیریت سیستم
│   ├── 📄 Contacts.tsx             مدیریت تماس‌ها
│   ├── 📄 Drafts.tsx               پیش‌نویس‌های نامه
│   ├── 📄 SendMessage.tsx          ارسال پیام داخلی
│   ├── 📄 SendLetter.tsx           ارسال نامه‌های رسمی
│   ├── 📄 LetterSettingsPanel.tsx  تنظیمات نامه و سرنویس
│   ├── 📄 Settings.tsx             تنظیمات کاربری
│   ├── 📄 Help.tsx                 صفحه کمک و راهنمایی
│   ├── 📄 JalaliPicker.tsx         انتخاب تاریخ جلالی
│   └── 📄 AdminPanel.tsx           پنل مدیریتی
│
├── 📁 context/                     Context API و State Management
│   └── 📄 StoreContext.tsx         مدیریت حالت عمومی پروژه
│
├── 📁 services/                    سرویس‌های API و ارتباطات
│   ├── 📄 apiService.ts            درخواست‌های HTTP به سرور
│   └── 📄 socketService.ts         اتصال WebSocket برای داده‌های لحظه‌ای
│
└── 📁 utils/                       ابزار و توابع کمکی
    └── 📄 jalali.ts               ابزار تاریخ جلالی (ایرانی)
```

---

### 🖥️ پوشه server/ (سرور بک‌اند)
```
server/
├── 📄 index.js                     فایل اصلی سرور Express
├── 📄 database.js                  تنظیمات و تابع‌های پایگاه‌داده SQLite
```

---

### 📊 پوشه data/ (داده‌ها و پایگاه‌داده)
```
data/
├── 📄 pantask.json                 فایل داده‌های ثابت یا تنظیمات
├── 📄 pantask.db                   پایگاه‌داده اصلی SQLite
├── 📄 pantask.db-shm              فایل حافظه مشترک SQLite
└── 📄 pantask.db-wal              فایل ثبت تغییرات SQLite
```

---

## 📚 توضیح تفصیلی هر فایل

### 🌍 فایل‌های سطح ریشه

#### **package.json**
- **مسیر:** `package.json`
- **نوع:** تنظیمات npm
- **توصیف:** شامل اطلاعات پروژه، اسکریپت‌های رانش، وابستگی‌ها و devDependencies
- **وابستگی‌های اصلی:** React, React Router, Express, Vite
- **اسکریپت‌های مهم:**
  - `dev:client` - راه‌اندازی سرور توسعه Vite
  - `dev:server` - راه‌اندازی سرور Express
  - `build` - بیلد پروداکشن
  - `start` - راه‌اندازی سرور
  - `preview` - دیدن پیش‌نمایش بیلد

#### **tsconfig.json**
- **مسیر:** `tsconfig.json`
- **نوع:** تنظیمات TypeScript
- **توصیف:** تنظیمات کامپایل TypeScript برای پروژه

#### **vite.config.ts**
- **مسیر:** `vite.config.ts`
- **نوع:** تنظیمات Vite
- **توصیف:** تنظیم Vite شامل پلاگین React، درگاه‌های پروکسی، و تنظیمات بیلد

#### **index.html**
- **مسیر:** `index.html`
- **نوع:** HTML
- **توصیف:** صفحه HTML اصلی که React در آن مونت می‌شود

#### **wrangler.jsonc**
- **مسیر:** `wrangler.jsonc`
- **نوع:** تنظیمات Cloudflare
- **توصیف:** تنظیمات استقرار در Cloudflare Workers

#### **ecosystem.config.cjs**
- **مسیر:** `ecosystem.config.cjs`
- **نوع:** تنظیمات PM2
- **توصیف:** تنظیم PM2 برای مدیریت فرآیند‌های سرور در پروداکشن

#### **README.md**
- **مسیر:** `README.md`
- **نوع:** مستندات
- **توصیف:** نوشتار توضیحی پروژه و نحوه استفاده

---

### 🎨 فایل‌های src/ (فرانت‌اند)

#### **App.tsx**
- **مسیر:** `src/App.tsx`
- **نوع:** React Component (TypeScript)
- **توصیف:** کامپوننت ریشه‌ای اپلیکیشن
- **وظایف:**
  - تعریف مسیرها و صفحات
  - مدیریت حالت لوگین و دسترسی
  - نمایش loader جلوی بارگیری داده‌ها
  - استفاده از React Router برای ناوبری

#### **main.tsx**
- **مسیر:** `src/main.tsx`
- **نوع:** React Entry Point (TypeScript)
- **توصیف:** نقطه ورود اپلیکیشن
- **وظایف:**
  - مونت کردن React در DOM
  - فراخوانی App.tsx

#### **types.ts**
- **مسیر:** `src/types.ts`
- **نوع:** TypeScript Type Definitions
- **توصیف:** تعریف تمام interface‌ها و type‌های استفاده‌شده در پروژه
- **شامل:**
  - `User` - اطلاعات کاربر
  - `Task` - ساختار وظیفه
  - `Message` - پیام‌های داخلی
  - `Letter` - نامه‌های رسمی
  - `AppNotification` - اطلاعیه‌های سیستم
  - و دیگر type‌های اصلی

---

### 🎯 پوشه src/components/

#### **Layout.tsx**
- **مسیر:** `src/components/Layout.tsx`
- **توصیف:** کامپوننت طرح‌بندی کلی صفحه
- **شامل:** Sidebar، TopNav و منطقه محتوا

#### **Sidebar.tsx**
- **مسیر:** `src/components/Sidebar.tsx`
- **توصیف:** نوار کناری ناوبری
- **وظایف:** منو ناوبری، لیستِ وظایف و دسترسی‌های کاربری

#### **TopNav.tsx**
- **مسیر:** `src/components/TopNav.tsx`
- **توصیف:** نوار بالایی هدر
- **وظایف:** اطلاعات کاربر، اطلاعیه‌ها و آیکون‌های عملی

#### **Dashboard.tsx**
- **مسیر:** `src/components/Dashboard.tsx`
- **توصیف:** صفحه داشبورد اصلی
- **وظایف:** نمایش خلاصه وظایف، آمار سریع و ابزار‌های دسترسی سریع

#### **TaskList.tsx**
- **مسیر:** `src/components/TaskList.tsx`
- **توصیف:** نمایش لیست وظایف
- **وظایف:** فیلتر، جستجو، مرتب‌سازی و نمایش وظایف

#### **TaskForm.tsx**
- **مسیر:** `src/components/TaskForm.tsx`
- **توصیف:** فرم ایجاد و ویرایش وظایف
- **وظایف:** درج اطلاعات وظیفه، انتخاب تاریخ، انتخاب مسئول

#### **TaskDetail.tsx**
- **مسیر:** `src/components/TaskDetail.tsx`
- **توصیف:** نمایش جزئیات کامل یک وظیفه
- **وظایف:** نمایش فایل‌ها، تبصره‌ها، تاریخچه و جزئیات

#### **AdminPanel.tsx**
- **مسیر:** `src/components/AdminPanel.tsx`
- **توصیف:** پنل مدیریت سیستم
- **وظایف:** مدیریت کاربران، تنظیمات سیستم، حذف و ویرایش داده‌ها

#### **Contacts.tsx**
- **مسیر:** `src/components/Contacts.tsx`
- **توصیف:** صفحه مدیریت تماس‌ها و گروه‌های تماس
- **وظایف:** افزودن/ویرایش تماس‌ها، ایجاد گروه‌ها

#### **Drafts.tsx**
- **مسیر:** `src/components/Drafts.tsx`
- **توصیف:** صفحه مدیریت پیش‌نویس‌های نامه
- **وظایف:** نمایش، ویرایش و ارسال پیش‌نویس‌ها

#### **SendMessage.tsx**
- **مسیر:** `src/components/SendMessage.tsx`
- **توصیف:** صفحه ارسال پیام‌های داخلی
- **وظایف:** نوشتن و ارسال پیام بین کاربران

#### **SendLetter.tsx**
- **مسیر:** `src/components/SendLetter.tsx`
- **توصیف:** صفحه ارسال نامه‌های رسمی
- **وظایف:** نوشتن نامه رسمی، انتخاب سرنویس، گرفتن امضا

#### **LetterSettingsPanel.tsx**
- **مسیر:** `src/components/LetterSettingsPanel.tsx`
- **توصیف:** تنظیمات نامه‌های رسمی و سرنویس‌ها
- **وظایف:** تعریف سرنویس، امضاهای دیجیتالی

#### **Settings.tsx**
- **مسیر:** `src/components/Settings.tsx`
- **توصیف:** تنظیمات و ترجیحات کاربری
- **وظایف:** تغییر کلمه‌رفتار، تنظیم تم، سایر ترجیحات

#### **Help.tsx**
- **مسیر:** `src/components/Help.tsx`
- **توصیف:** صفحه کمک و راهنمایی
- **وظایف:** نمایش پرسش‌های متداول، راهنمایی کاربر

#### **JalaliPicker.tsx**
- **مسیر:** `src/components/JalaliPicker.tsx`
- **توصیف:** کامپوننت انتخاب‌کننده تاریخ جلالی (ایرانی)
- **وظایف:** انتخاب تاریخ در قالب هجری شمسی

---

### 🔌 پوشه src/context/

#### **StoreContext.tsx**
- **مسیر:** `src/context/StoreContext.tsx`
- **نوع:** React Context API
- **توصیف:** مدیریت حالت عمومی اپلیکیشن
- **شامل:**
  - حالت‌های: لیست وظایف، پیام‌ها، نامه‌ها، کاربران
  - توابع: لوگین، خروج، ایجاد/ویرایش وظیفه
  - مدیریت تم و تنظیمات سیستم
  - ارتباط با سرور و WebSocket

---

### 🌐 پوشه src/services/

#### **apiService.ts**
- **مسیر:** `src/services/apiService.ts`
- **توصیف:** سرویس درخواست‌های HTTP به سرور
- **وظایف:**
  - درخواست‌های GET/POST/PUT/DELETE
  - مدیریت token احراز‌هویت
  - ارسال و دریافت داده‌ها

#### **socketService.ts**
- **مسیر:** `src/services/socketService.ts`
- **توصیف:** سرویس اتصال WebSocket
- **وظایف:**
  - اتصال لحظه‌ای به سرور
  - دریافت اطلاعیه‌ها به‌صورت لحظه‌ای
  -동기‌سازی داده‌ها میان کاربران

---

### 🔧 پوشه src/utils/

#### **jalali.ts**
- **مسیر:** `src/utils/jalali.ts`
- **توصیف:** ابزار تاریخ جلالی (هجری شمسی)
- **وظایف:**
  - تبدیل تاریخ میلادی به جلالی
  - تبدیل تاریخ جلالی به میلادی
  - فرمت‌کردن و دستکاری تاریخ

---

### 🖥️ پوشه server/

#### **server/index.js**
- **مسیر:** `server/index.js`
- **نوع:** Express.js Server
- **توصیف:** سرور API اصلی پروژه
- **وظایف:**
  - فراهم‌کردن API برای فرانت‌اند
  - مدیریت احراز هویت
  - مدیریت وظایف، پیام‌ها و نامه‌ها
  - اتصال به پایگاه‌داده SQLite
  - WebSocket برای پیام‌های لحظه‌ای
- **روت‌های اصلی:**
  - `/api/auth/*` - احراز‌هویت
  - `/api/users/*` - مدیریت کاربران
  - `/api/tasks/*` - مدیریت وظایف
  - `/api/messages/*` - نامه‌ها و پیام‌ها
  - `/api/contacts/*` - مدیریت تماس‌ها

#### **server/database.js**
- **مسیر:** `server/database.js`
- **توصیف:** تنظیمات و توابع پایگاه‌داده SQLite
- **وظایف:**
  - اتصال به پایگاه‌داده
  - تعریف جداول
  - توابع query داده‌ها
  - ایجاد schema پایگاه‌داده اولیه

---

### 📊 پوشه data/

#### **pantask.db**
- **مسیر:** `data/pantask.db`
- **نوع:** SQLite Database
- **توصیف:** پایگاه‌داده اصلی پروژه
- **شامل جداول:**
  - `users` - اطلاعات کاربران
  - `tasks` - وظایف
  - `messages` - پیام‌های داخلی
  - `letters` - نامه‌های رسمی
  - `notifications` - اطلاعیه‌ها
  - و سایر جداول

#### **pantask.db-shm** و **pantask.db-wal**
- **مسیر:** `data/pantask.db-shm` و `data/pantask.db-wal`
- **توصیف:** فایل‌های حافظه مشترک و ثبت تغییرات SQLite
- **توصیف تکنیکی:** SQLite برای بهتر کردن کارایی از نقطه‌ای در زمان (WAL) استفاده می‌کند

#### **pantask.json**
- **مسیر:** `data/pantask.json`
- **توصیف:** فایل داده‌های ثابت یا تنظیمات
- **کاربرد:** شامل داده‌های اولیه یا تنظیمات سیستم

---

## 🎓 خلاصه معماری پروژه

```
┌─────────────────────────────────────────┐
│     فرانت‌اند (React + TypeScript)     │
├────────────────────────────────────────┤
│ Components │ Context │ Services │Utils │
└────────────┬───────────────────────────┘
             │ HTTP & WebSocket
             │
┌────────────▼───────────────────────────┐
│   سرور (Express.js + SQLite)          │
├────────────────────────────────────────┤
│  API Routes │ Auth │ Database │ Socket │
└────────────┬───────────────────────────┘
             │
┌────────────▼───────────────────────────┐
│     پایگاه‌داده (SQLite)              │
├────────────────────────────────────────┤
│  Users │ Tasks │ Messages │ Letters... │
└────────────────────────────────────────┘
```

---

## 🔍 جدول خلاصه

| مدول | فایل | توصیف کوتاه |
|------|------|------------|
| **تنظیمات** | `package.json` | نام‌ پروژه و وابستگی‌ها |
| **تنظیمات** | `tsconfig.json` | تنظیم TypeScript |
| **تنظیمات** | `vite.config.ts` | تنظیم Vite |
| **رایت‌اند** | `src/App.tsx` | کامپوننت ریشه‌ای |
| **رایت‌اند** | `src/main.tsx` | نقطه ورود |
| **تایپ‌ها** | `src/types.ts` | interface‌های TypeScript |
| **کامپوننت‌ها** | `src/components/*` | UI کامپوننت‌ها |
| **Context** | `src/context/StoreContext.tsx` | مدیریت حالت عمومی |
| **سرویس‌ها** | `src/services/apiService.ts` | درخواست‌های HTTP |
| **سرویس‌ها** | `src/services/socketService.ts` | اتصال WebSocket |
| **ابزار‌ها** | `src/utils/jalali.ts` | کار با تاریخ جلالی |
| **سرور** | `server/index.js` | Express API Server |
| **سرور** | `server/database.js` | تنظیم SQLite |
| **داده‌ها** | `data/pantask.db` | پایگاه‌داده اصلی |

---

**انتهای نقشه پروژه**
