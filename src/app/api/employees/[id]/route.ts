import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';

// GET single employee
export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const [rows] = await pool.execute('SELECT * FROM employees WHERE id = ?', [params.id]);
    const employees = rows as any[];
    if (employees.length === 0) {
      return NextResponse.json({ success: false, error: 'ไม่พบข้อมูลพนักงาน' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: employees[0] });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'ไม่สามารถดึงข้อมูลได้' }, { status: 500 });
  }
}

// PUT update employee
export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await request.json();
    const { first_name, last_name, email, phone, department, position, salary, hire_date, status } = body;

    const [result] = await pool.execute(
      `UPDATE employees SET first_name=?, last_name=?, email=?, phone=?, department=?, position=?, salary=?, hire_date=?, status=?, updated_at=NOW()
       WHERE id=?`,
      [first_name, last_name, email, phone, department, position, salary, hire_date, status, params.id]
    );

    return NextResponse.json({ success: true, message: 'อัปเดตข้อมูลสำเร็จ', data: result });
  } catch (error: any) {
    if (error.code === 'ER_DUP_ENTRY') {
      return NextResponse.json({ success: false, error: 'อีเมลนี้มีในระบบแล้ว' }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: 'ไม่สามารถอัปเดตข้อมูลได้' }, { status: 500 });
  }
}

// DELETE employee
export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await pool.execute('DELETE FROM employees WHERE id = ?', [params.id]);
    return NextResponse.json({ success: true, message: 'ลบพนักงานสำเร็จ' });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'ไม่สามารถลบข้อมูลได้' }, { status: 500 });
  }
}
