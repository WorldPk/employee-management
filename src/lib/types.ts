export interface Employee {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  department: string;
  position: string;
  salary: number;
  hire_date: string;
  status: 'active' | 'inactive';
  created_at?: string;
  updated_at?: string;
}

export type EmployeeFormData = Omit<Employee, 'id' | 'created_at' | 'updated_at'>;
