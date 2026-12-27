export interface Student {
  studentId?: number;
  studentName: string;
  email: string;
  phoneNumber: string;
  course: string;
  department: string;
  yearOfStudy: number;
  gender: 'Male' | 'Female' | 'Other' | string;
  status: 'Active' | 'Inactive' | string;
}

export type StudentRequest = Omit<Student, 'studentId'>;
