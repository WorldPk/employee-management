-- ========================================
-- Employee Management System - Database Setup
-- ========================================

-- สร้าง Database
CREATE DATABASE IF NOT EXISTS employee_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE employee_db;

-- สร้าง Table
CREATE TABLE IF NOT EXISTS employees (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  first_name  VARCHAR(100)   NOT NULL,
  last_name   VARCHAR(100)   NOT NULL,
  email       VARCHAR(150)   NOT NULL UNIQUE,
  phone       VARCHAR(20),
  department  VARCHAR(100)   NOT NULL,
  position    VARCHAR(100),
  salary      DECIMAL(12,2)  DEFAULT 0,
  hire_date   DATE,
  status      ENUM('active','inactive') DEFAULT 'active',
  created_at  DATETIME       DEFAULT CURRENT_TIMESTAMP,
  updated_at  DATETIME       DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_department (department),
  INDEX idx_status (status),
  INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- ข้อมูลตัวอย่าง (Sample Data)
-- ========================================
INSERT INTO employees (first_name, last_name, email, phone, department, position, salary, hire_date, status) VALUES
('สมชาย',   'ใจดี',    'somchai@company.com',  '0812345678', 'วิศวกรรม',       'Senior Developer',        75000, '2021-03-15', 'active'),
('สมหญิง',  'แสนดี',   'somying@company.com',  '0823456789', 'การตลาด',        'Marketing Manager',       65000, '2020-07-01', 'active'),
('อนันต์',  'มีสุข',   'anan@company.com',     '0834567890', 'ไอที',           'System Administrator',    55000, '2022-01-10', 'active'),
('วิไล',    'รักดี',   'wilai@company.com',    '0845678901', 'ทรัพยากรบุคคล', 'HR Specialist',           48000, '2021-09-20', 'active'),
('ประสิทธิ์','ทองดี',   'prasit@company.com',   '0856789012', 'การเงิน',        'Financial Analyst',       60000, '2019-05-30', 'active'),
('มณี',     'ศรีสุข',  'manee@company.com',    '0867890123', 'ฝ่ายขาย',        'Sales Representative',    42000, '2023-02-14', 'active'),
('กิตติ',   'พัฒนา',   'kitti@company.com',    '0878901234', 'วิศวกรรม',       'Junior Developer',        40000, '2023-08-01', 'active'),
('ลลิตา',   'สวยงาม',  'lalita@company.com',   '0889012345', 'ปฏิบัติการ',    'Operations Coordinator',  45000, '2022-06-15', 'inactive'),
('ชาญชัย',  'เก่งมาก', 'chanchai@company.com', '0890123456', 'กฎหมาย',        'Legal Counsel',           80000, '2018-11-01', 'active'),
('รุ่งนภา',  'ฝันดี',   'rungnapa@company.com', '0801234567', 'การตลาด',       'Content Creator',         38000, '2023-11-20', 'active');

-- ตรวจสอบข้อมูล
SELECT COUNT(*) as total_employees FROM employees;
SELECT department, COUNT(*) as count FROM employees GROUP BY department;
