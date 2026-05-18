'use client';
import { Employee } from '@/lib/types';
import { AlertTriangle } from 'lucide-react';

interface Props {
  employee: Employee;
  onClose: () => void;
  onConfirm: () => void;
  loading: boolean;
}

export default function DeleteModal({ employee, onClose, onConfirm, loading }: Props) {
  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={{ background: 'var(--bg-card)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '16px', width: '90%', maxWidth: '420px', padding: '32px', animation: 'slideUp 0.3s ease' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '16px' }}>
          <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'rgba(239,68,68,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(239,68,68,0.3)' }}>
            <AlertTriangle size={26} color="#ef4444" />
          </div>
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '8px' }}>ยืนยันการลบ</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.6 }}>
              คุณต้องการลบข้อมูลของ <strong style={{ color: 'var(--text-primary)' }}>{employee.first_name} {employee.last_name}</strong> ใช่หรือไม่?<br />
              <span style={{ color: 'var(--accent-red)', fontSize: '13px' }}>การกระทำนี้ไม่สามารถยกเลิกได้</span>
            </p>
          </div>
          <div style={{ display: 'flex', gap: '12px', width: '100%' }}>
            <button onClick={onClose} style={{ flex: 1, background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-secondary)', padding: '10px', borderRadius: '8px', cursor: 'pointer', fontFamily: 'inherit', fontSize: '14px' }}>
              ยกเลิก
            </button>
            <button onClick={onConfirm} disabled={loading} className="btn-danger" style={{ flex: 1, justifyContent: 'center', padding: '10px', background: 'rgba(239,68,68,0.15)', color: '#ef4444', border: '1px solid rgba(239,68,68,0.3)' }}>
              {loading ? '⏳ กำลังลบ...' : '🗑️ ยืนยันลบ'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
