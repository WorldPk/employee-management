import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { EmployeeFormData } from '@/lib/types';

// GET all employees
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const department = searchParams.get('department') || '';

    let query = 'SELECT * FROM employees WHERE 1=1';
    const params: string[] = [];

    if (search) {
      query += ' AND (first_name LIKE ? OR last_name LIKE ? OR email LIKE ? OR position LIKE ?)';
      params.push(`%${search}%`, `%${search}%`, `%${search}%`, `%${search}%`);
    }
    if (department) {
      query += ' AND department = ?';
      params.push(department);
    }

    query += ' ORDER BY created_at DESC';

    const [rows] = await pool.execute(query, params);
    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    console.error('GET Error:', error);
    return NextResponse.json({ success: false, error: 'ไม่สามารถดึงข้อมูลได้' }, { status: 500 });
  }
}

// POST create new employee
export async function POST(request: NextRequest) {
  try {
    const body: EmployeeFormData = await request.json();
    const { first_name, last_name, email, phone, department, position, salary, hire_date, status } = body;

    const [result] = await pool.execute(
      `INSERT INTO employees (first_name, last_name, email, phone, department, position, salary, hire_date, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [first_name, last_name, email, phone, department, position, salary, hire_date, status]
    );

    return NextResponse.json({ success: true, message: 'เพิ่มพนักงานสำเร็จ', data: result }, { status: 201 });
  } catch (error: any) {
    console.error('POST Error:', error);
    if (error.code === 'ER_DUP_ENTRY') {
      return NextResponse.json({ success: false, error: 'อีเมลนี้มีในระบบแล้ว' }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: 'ไม่สามารถเพิ่มข้อมูลได้' }, { status: 500 });
  }
}
