'use client';
import { useState, useEffect } from 'react';
import { X, User, Mail, Phone, Building2, Briefcase, DollarSign, Calendar } from 'lucide-react';
import { Employee, EmployeeFormData } from '@/lib/types';

const DEPARTMENTS = ['วิศวกรรม', 'การตลาด', 'ทรัพยากรบุคคล', 'การเงิน', 'ไอที', 'ปฏิบัติการ', 'ฝ่ายขาย', 'กฎหมาย'];

interface Props {
  employee?: Employee | null;
  onClose: () => void;
  onSuccess: () => void;
}

const emptyForm: EmployeeFormData = {
  first_name: '', last_name: '', email: '', phone: '',
  department: '', position: '', salary: 0, hire_date: '', status: 'active',
};

export default function EmployeeModal({ employee, onClose, onSuccess }: Props) {
  const [form, setForm] = useState<EmployeeFormData>(emptyForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const isEdit = !!employee;

  useEffect(() => {
    if (employee) {
      setForm({
        first_name: employee.first_name,
        last_name: employee.last_name,
        email: employee.email,
        phone: employee.phone,
        department: employee.department,
        position: employee.position,
        salary: employee.salary,
        hire_date: employee.hire_date?.split('T')[0] || '',
        status: employee.status,
      });
    } else {
      setForm({ ...emptyForm, hire_date: new Date().toISOString().split('T')[0] });
    }
  }, [employee]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: name === 'salary' ? Number(value) : value }));
  };

  const handleSubmit = async () => {
    setError('');
    if (!form.first_name || !form.last_name || !form.email || !form.department) {
      setError('กรุณากรอกข้อมูลที่จำเป็นให้ครบถ้วน');
      return;
    }
    setLoading(true);
    try {
      const url = isEdit ? `/api/employees/${employee!.id}` : '/api/employees';
      const method = isEdit ? 'PUT' : 'POST';
      const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const data = await res.json();
      if (!data.success) { setError(data.error || 'เกิดข้อผิดพลาด'); return; }
      onSuccess();
      onClose();
    } catch {
      setError('เกิดข้อผิดพลาดในการเชื่อมต่อ');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        {/* Header */}
        <div style={{ padding: '24px 28px 20px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '18px', fontWeight: 600, color: 'var(--text-primary)' }}>
              {isEdit ? '✏️ แก้ไขข้อมูลพนักงาน' : '➕ เพิ่มพนักงานใหม่'}
            </h2>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>
              {isEdit ? `กำลังแก้ไข: ${employee!.first_name} ${employee!.last_name}` : 'กรอกข้อมูลพนักงานให้ครบถ้วน'}
            </p>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: '4px', borderRadius: '6px', lineHeight: 1 }}>
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: '24px 28px' }}>
          {error && (
            <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#ef4444', padding: '12px 16px', borderRadius: '8px', marginBottom: '20px', fontSize: '14px' }}>
              ⚠️ {error}
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 500 }}>ชื่อ *</label>
              <div style={{ position: 'relative' }}>
                <User size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input className="input-field" style={{ paddingLeft: '36px' }} name="first_name" value={form.first_name} onChange={handleChange} placeholder="ชื่อ" />
              </div>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 500 }}>นามสกุล *</label>
              <input className="input-field" name="last_name" value={form.last_name} onChange={handleChange} placeholder="นามสกุล" />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 500 }}>อีเมล *</label>
              <div style={{ position: 'relative' }}>
                <Mail size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input className="input-field" style={{ paddingLeft: '36px' }} name="email" type="email" value={form.email} onChange={handleChange} placeholder="example@company.com" />
              </div>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 500 }}>เบอร์โทร</label>
              <div style={{ position: 'relative' }}>
                <Phone size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input className="input-field" style={{ paddingLeft: '36px' }} name="phone" value={form.phone} onChange={handleChange} placeholder="0812345678" />
              </div>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 500 }}>แผนก *</label>
              <div style={{ position: 'relative' }}>
                <Building2 size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', pointerEvents: 'none', zIndex: 1 }} />
                <select className="input-field" style={{ paddingLeft: '36px', appearance: 'none' }} name="department" value={form.department} onChange={handleChange}>
                  <option value="">เลือกแผนก</option>
                  {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 500 }}>ตำแหน่ง</label>
              <div style={{ position: 'relative' }}>
                <Briefcase size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input className="input-field" style={{ paddingLeft: '36px' }} name="position" value={form.position} onChange={handleChange} placeholder="ตำแหน่งงาน" />
              </div>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 500 }}>เงินเดือน (บาท)</label>
              <div style={{ position: 'relative' }}>
                <DollarSign size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input className="input-field" style={{ paddingLeft: '36px' }} name="salary" type="number" value={form.salary} onChange={handleChange} placeholder="0" />
              </div>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 500 }}>วันที่เริ่มงาน</label>
              <div style={{ position: 'relative' }}>
                <Calendar size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input className="input-field" style={{ paddingLeft: '36px' }} name="hire_date" type="date" value={form.hire_date} onChange={handleChange} />
              </div>
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={{ display: 'block', fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 500 }}>สถานะ</label>
              <div style={{ display: 'flex', gap: '12px' }}>
                {(['active', 'inactive'] as const).map(s => (
                  <label key={s} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', padding: '10px 16px', borderRadius: '8px', border: `1px solid ${form.status === s ? (s === 'active' ? '#10b981' : '#ef4444') : 'var(--border)'}`, background: form.status === s ? (s === 'active' ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)') : 'transparent', flex: 1, transition: 'all 0.2s' }}>
                    <input type="radio" name="status" value={s} checked={form.status === s} onChange={handleChange} style={{ display: 'none' }} />
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: form.status === s ? (s === 'active' ? '#10b981' : '#ef4444') : 'var(--text-muted)' }} />
                    <span style={{ fontSize: '14px', color: form.status === s ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                      {s === 'active' ? '🟢 ทำงานอยู่' : '🔴 พ้นสภาพ'}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{ padding: '16px 28px 24px', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
          <button onClick={onClose} style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-secondary)', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontFamily: 'inherit', fontSize: '14px' }}>
            ยกเลิก
          </button>
          <button className="btn-primary" onClick={handleSubmit} disabled={loading}>
            {loading ? '⏳ กำลังบันทึก...' : isEdit ? '💾 บันทึกการแก้ไข' : '✅ เพิ่มพนักงาน'}
          </button>
        </div>
      </div>
    </div>
  );
}
