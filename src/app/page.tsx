'use client';
import { useState, useEffect, useCallback } from 'react';
import { Search, Plus, Pencil, Trash2, Users, UserCheck, UserX, Building2, ChevronDown, RefreshCw } from 'lucide-react';
import { Employee } from '@/lib/types';
import EmployeeModal from '@/components/EmployeeModal';
import DeleteModal from '@/components/DeleteModal';

const DEPARTMENTS = ['', 'วิศวกรรม', 'การตลาด', 'ทรัพยากรบุคคล', 'การเงิน', 'ไอที', 'ปฏิบัติการ', 'ฝ่ายขาย', 'กฎหมาย'];

const DEPT_COLORS: Record<string, { bg: string; color: string }> = {
  'วิศวกรรม':    { bg: 'rgba(59,130,246,0.15)',  color: '#3b82f6' },
  'การตลาด':     { bg: 'rgba(236,72,153,0.15)',   color: '#ec4899' },
  'ทรัพยากรบุคคล': { bg: 'rgba(245,158,11,0.15)', color: '#f59e0b' },
  'การเงิน':     { bg: 'rgba(16,185,129,0.15)',   color: '#10b981' },
  'ไอที':        { bg: 'rgba(139,92,246,0.15)',   color: '#8b5cf6' },
  'ปฏิบัติการ':  { bg: 'rgba(6,182,212,0.15)',    color: '#06b6d4' },
  'ฝ่ายขาย':    { bg: 'rgba(249,115,22,0.15)',   color: '#f97316' },
  'กฎหมาย':     { bg: 'rgba(156,163,175,0.15)',  color: '#9ca3af' },
};

const getAvatar = (name: string) => {
  const colors = ['#3b82f6','#8b5cf6','#10b981','#f59e0b','#ef4444','#06b6d4','#ec4899','#f97316'];
  const idx = name.charCodeAt(0) % colors.length;
  return { color: colors[idx], letter: name.charAt(0).toUpperCase() };
};

export default function HomePage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editEmployee, setEditEmployee] = useState<Employee | null>(null);
  const [deleteEmployee, setDeleteEmployee] = useState<Employee | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

  const showToast = (msg: string, type: 'success' | 'error') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchEmployees = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.set('search', search);
      if (deptFilter) params.set('department', deptFilter);
      const res = await fetch(`/api/employees?${params}`);
      const data = await res.json();
      if (data.success) setEmployees(data.data);
    } catch {
      showToast('ไม่สามารถโหลดข้อมูลได้', 'error');
    } finally {
      setLoading(false);
    }
  }, [search, deptFilter]);

  useEffect(() => {
    const t = setTimeout(fetchEmployees, 300);
    return () => clearTimeout(t);
  }, [fetchEmployees]);

  const handleDelete = async () => {
    if (!deleteEmployee) return;
    setDeleteLoading(true);
    try {
      const res = await fetch(`/api/employees/${deleteEmployee.id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        showToast('ลบพนักงานสำเร็จ', 'success');
        setDeleteEmployee(null);
        fetchEmployees();
      }
    } catch {
      showToast('เกิดข้อผิดพลาดในการลบ', 'error');
    } finally {
      setDeleteLoading(false);
    }
  };

  const activeCount = employees.filter(e => e.status === 'active').length;
  const inactiveCount = employees.filter(e => e.status === 'inactive').length;
  const depts = new Set(employees.map(e => e.department)).size;

  const formatSalary = (n: number) => new Intl.NumberFormat('th-TH').format(n);
  const formatDate = (d: string) => d ? new Date(d).toLocaleDateString('th-TH', { year: 'numeric', month: 'short', day: 'numeric' }) : '-';

  return (
    <div style={{ minHeight: '100vh', padding: '0' }}>
      {/* Toast */}
      {toast && (
        <div style={{ position: 'fixed', top: '24px', right: '24px', zIndex: 100, padding: '14px 20px', borderRadius: '10px', background: toast.type === 'success' ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)', border: `1px solid ${toast.type === 'success' ? 'rgba(16,185,129,0.4)' : 'rgba(239,68,68,0.4)'}`, color: toast.type === 'success' ? '#10b981' : '#ef4444', fontSize: '14px', fontWeight: 500, animation: 'slideUp 0.3s ease', backdropFilter: 'blur(10px)' }}>
          {toast.type === 'success' ? '✅' : '❌'} {toast.msg}
        </div>
      )}

      {/* Header */}
      <div style={{ borderBottom: '1px solid var(--border)', background: 'rgba(13,21,38,0.8)', backdropFilter: 'blur(12px)', position: 'sticky', top: 0, zIndex: 10 }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '18px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'linear-gradient(135deg, #2563eb, #06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Users size={20} color="white" />
            </div>
            <div>
              <h1 style={{ fontSize: '18px', fontWeight: 700, letterSpacing: '-0.3px' }}>ระบบจัดการพนักงาน</h1>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '1px' }}>Employee Management System</p>
            </div>
          </div>
          <button className="btn-primary" onClick={() => { setEditEmployee(null); setShowModal(true); }}>
            <Plus size={16} /> เพิ่มพนักงาน
          </button>
        </div>
      </div>

      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '32px' }}>
        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '28px' }}>
          <div className="stat-card blue">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.5px' }}>พนักงานทั้งหมด</p>
                <p style={{ fontSize: '32px', fontWeight: 700, marginTop: '8px', color: 'var(--text-primary)' }}>{employees.length}</p>
              </div>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(59,130,246,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Users size={20} color="#3b82f6" />
              </div>
            </div>
          </div>
          <div className="stat-card green">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.5px' }}>ทำงานอยู่</p>
                <p style={{ fontSize: '32px', fontWeight: 700, marginTop: '8px', color: '#10b981' }}>{activeCount}</p>
              </div>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(16,185,129,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <UserCheck size={20} color="#10b981" />
              </div>
            </div>
          </div>
          <div className="stat-card yellow" style={{ ['--before-bg' as string]: 'red' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.5px' }}>พ้นสภาพ</p>
                <p style={{ fontSize: '32px', fontWeight: 700, marginTop: '8px', color: '#f59e0b' }}>{inactiveCount}</p>
              </div>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(245,158,11,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <UserX size={20} color="#f59e0b" />
              </div>
            </div>
          </div>
          <div className="stat-card purple">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.5px' }}>แผนก</p>
                <p style={{ fontSize: '32px', fontWeight: 700, marginTop: '8px', color: '#8b5cf6' }}>{depts}</p>
              </div>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(139,92,246,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Building2 size={20} color="#8b5cf6" />
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: '12px', marginBottom: '20px', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '240px', position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input className="input-field" style={{ paddingLeft: '42px' }} placeholder="ค้นหาพนักงาน..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div style={{ position: 'relative', minWidth: '180px' }}>
            <Building2 size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', pointerEvents: 'none', zIndex: 1 }} />
            <select className="input-field" style={{ paddingLeft: '36px', appearance: 'none', paddingRight: '32px' }} value={deptFilter} onChange={e => setDeptFilter(e.target.value)}>
              <option value="">ทุกแผนก</option>
              {DEPARTMENTS.filter(Boolean).map(d => <option key={d} value={d}>{d}</option>)}
            </select>
            <ChevronDown size={14} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', pointerEvents: 'none' }} />
          </div>
          <button onClick={fetchEmployees} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text-secondary)', padding: '10px 16px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontFamily: 'inherit' }}>
            <RefreshCw size={14} /> รีเฟรช
          </button>
        </div>

        {/* Table */}
        <div className="card" style={{ overflow: 'hidden' }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)', background: 'rgba(255,255,255,0.02)' }}>
                  {['พนักงาน', 'แผนก / ตำแหน่ง', 'ติดต่อ', 'เงินเดือน', 'วันที่เริ่มงาน', 'สถานะ', 'จัดการ'].map(h => (
                    <th key={h} style={{ padding: '14px 20px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', whiteSpace: 'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
                      {Array.from({ length: 7 }).map((_, j) => (
                        <td key={j} style={{ padding: '16px 20px' }}>
                          <div style={{ height: '16px', background: 'var(--bg-card-hover)', borderRadius: '4px', animation: 'pulse 1.5s infinite', width: j === 0 ? '160px' : '100px' }} />
                        </td>
                      ))}
                    </tr>
                  ))
                ) : employees.length === 0 ? (
                  <tr>
                    <td colSpan={7} style={{ padding: '60px', textAlign: 'center', color: 'var(--text-muted)' }}>
                      <div style={{ fontSize: '40px', marginBottom: '12px' }}>🔍</div>
                      <p style={{ fontSize: '16px', marginBottom: '4px' }}>ไม่พบข้อมูลพนักงาน</p>
                      <p style={{ fontSize: '13px' }}>{search ? 'ลองเปลี่ยนคำค้นหา' : 'เริ่มต้นด้วยการเพิ่มพนักงานใหม่'}</p>
                    </td>
                  </tr>
                ) : employees.map(emp => {
                  const avatar = getAvatar(emp.first_name);
                  const dept = DEPT_COLORS[emp.department] || { bg: 'rgba(156,163,175,0.15)', color: '#9ca3af' };
                  return (
                    <tr key={emp.id} className="table-row" style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '14px 20px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: avatar.color + '22', border: `2px solid ${avatar.color}44`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '15px', fontWeight: 700, color: avatar.color, flexShrink: 0 }}>
                            {avatar.letter}
                          </div>
                          <div>
                            <p style={{ fontWeight: 600, fontSize: '14px' }}>{emp.first_name} {emp.last_name}</p>
                            <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>#{emp.id.toString().padStart(4, '0')}</p>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: '14px 20px' }}>
                        <span className="dept-badge" style={{ background: dept.bg, color: dept.color, display: 'inline-block', marginBottom: '4px' }}>{emp.department}</span>
                        <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{emp.position || '-'}</p>
                      </td>
                      <td style={{ padding: '14px 20px' }}>
                        <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{emp.email}</p>
                        <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{emp.phone || '-'}</p>
                      </td>
                      <td style={{ padding: '14px 20px' }}>
                        <span style={{ fontSize: '14px', fontWeight: 600, color: '#10b981' }}>฿{formatSalary(emp.salary)}</span>
                      </td>
                      <td style={{ padding: '14px 20px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                        {formatDate(emp.hire_date)}
                      </td>
                      <td style={{ padding: '14px 20px' }}>
                        <span className={emp.status === 'active' ? 'badge-active' : 'badge-inactive'}>
                          {emp.status === 'active' ? '● ทำงานอยู่' : '● พ้นสภาพ'}
                        </span>
                      </td>
                      <td style={{ padding: '14px 20px' }}>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button className="btn-edit" onClick={() => { setEditEmployee(emp); setShowModal(true); }}>
                            <Pencil size={13} /> แก้ไข
                          </button>
                          <button className="btn-danger" onClick={() => setDeleteEmployee(emp)}>
                            <Trash2 size={13} /> ลบ
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          {employees.length > 0 && (
            <div style={{ padding: '12px 20px', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>แสดง {employees.length} รายการ</p>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>ระบบจัดการพนักงาน v1.0</p>
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      {showModal && (
        <EmployeeModal
          employee={editEmployee}
          onClose={() => { setShowModal(false); setEditEmployee(null); }}
          onSuccess={() => { showToast(editEmployee ? 'อัปเดตข้อมูลสำเร็จ' : 'เพิ่มพนักงานสำเร็จ', 'success'); fetchEmployees(); }}
        />
      )}
      {deleteEmployee && (
        <DeleteModal
          employee={deleteEmployee}
          onClose={() => setDeleteEmployee(null)}
          onConfirm={handleDelete}
          loading={deleteLoading}
        />
      )}
    </div>
  );
}
