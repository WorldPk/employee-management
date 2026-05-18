# 👥 ระบบจัดการพนักงาน (Employee Management System)

ระบบ CRUD พนักงานครบวงจร สร้างด้วย **Next.js 14** + **MySQL** + **TypeScript**

---

## 🚀 วิธีติดตั้งและรันโปรเจกต์

### 1. ติดตั้ง Dependencies

```bash
npm install
```

### 2. ตั้งค่า MySQL Database

รันไฟล์ SQL เพื่อสร้างฐานข้อมูล:
```bash
mysql -u root -p < database/setup.sql
```

หรือรันใน MySQL Client:
```sql
SOURCE /path/to/database/setup.sql;
```

### 3. ตั้งค่า Environment Variables

คัดลอกไฟล์ตัวอย่าง:
```bash
cp .env.local.example .env.local
```

แก้ไข `.env.local`:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=employee_db
```

### 4. รันโปรเจกต์

```bash
npm run dev
```

เปิดเบราว์เซอร์ที่ **http://localhost:3000**

---

## 📁 โครงสร้างโปรเจกต์

```
employee-management/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── employees/
│   │   │       ├── route.ts          # GET all, POST create
│   │   │       └── [id]/route.ts     # GET one, PUT update, DELETE
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx                  # หน้าหลัก
│   ├── components/
│   │   ├── EmployeeModal.tsx          # Modal เพิ่ม/แก้ไข
│   │   └── DeleteModal.tsx            # Modal ยืนยันลบ
│   └── lib/
│       ├── db.ts                      # MySQL Connection Pool
│       └── types.ts                   # TypeScript Types
├── database/
│   └── setup.sql                      # SQL สร้าง DB + ข้อมูลตัวอย่าง
└── .env.local.example
```

---

## 🔌 API Endpoints

| Method | Endpoint | คำอธิบาย |
|--------|----------|-----------|
| `GET` | `/api/employees` | ดึงรายชื่อพนักงานทั้งหมด |
| `GET` | `/api/employees?search=ชื่อ` | ค้นหาพนักงาน |
| `GET` | `/api/employees?department=ไอที` | กรองตามแผนก |
| `POST` | `/api/employees` | เพิ่มพนักงานใหม่ |
| `GET` | `/api/employees/:id` | ดึงข้อมูลพนักงาน 1 คน |
| `PUT` | `/api/employees/:id` | อัปเดตข้อมูลพนักงาน |
| `DELETE` | `/api/employees/:id` | ลบพนักงาน |

---

## ✨ ฟีเจอร์

- ✅ **เพิ่ม** พนักงานใหม่พร้อมข้อมูลครบถ้วน
- ✅ **แก้ไข** ข้อมูลพนักงานได้ทันที
- ✅ **ลบ** พนักงาน พร้อม Confirmation Dialog
- ✅ **ค้นหา** แบบ Real-time
- ✅ **กรองตามแผนก**
- ✅ **Dashboard** แสดงสถิติสรุป
- ✅ **Responsive** รองรับทุกขนาดหน้าจอ

---

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: MySQL 8.0+
- **ORM/Driver**: mysql2 (Connection Pool)
