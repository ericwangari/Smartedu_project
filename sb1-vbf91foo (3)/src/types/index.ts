export interface User {
  id: string;
  username: string;
  email: string;
  full_name: string;
  role: 'student' | 'lecturer' | 'admin' | 'accountant';
  created_at: string;
  updated_at: string;
}

export interface Course {
  id: string;
  course_code: string;
  course_name: string;
  description: string;
  credits: number;
  lecturer_id: string;
  semester: string;
  academic_year: string;
  created_at: string;
  lecturer?: User;
}

export interface Assignment {
  id: string;
  course_id: string;
  title: string;
  description: string;
  due_date: string;
  total_marks: number;
  created_at: string;
  course?: Course;
}

export interface Grade {
  id: string;
  student_id: string;
  course_id: string;
  assignment_id?: string;
  marks: number;
  total_marks: number;
  grade_type: 'assignment' | 'exam' | 'quiz';
  created_at: string;
  student?: User;
  course?: Course;
  assignment?: Assignment;
}

export interface Enrollment {
  id: string;
  student_id: string;
  course_id: string;
  enrollment_date: string;
  status: 'active' | 'completed' | 'dropped';
  student?: User;
  course?: Course;
}

export interface Fee {
  id: string;
  student_id: string;
  fee_type: string;
  amount: number;
  due_date: string;
  status: 'pending' | 'paid' | 'overdue';
  created_at: string;
  student?: User;
}

export interface Payment {
  id: string;
  fee_id: string;
  student_id: string;
  amount: number;
  payment_date: string;
  payment_method: string;
  reference_number: string;
  created_at: string;
  fee?: Fee;
  student?: User;
}

export interface Attendance {
  id: string;
  student_id: string;
  course_id: string;
  date: string;
  status: 'present' | 'absent' | 'late';
  created_at: string;
  student?: User;
  course?: Course;
}