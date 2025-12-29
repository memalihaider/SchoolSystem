// ============================================
// MOCK DATA FOR ENTERPRISE SCHOOL MANAGEMENT SYSTEM
// ============================================

// Types
export interface User {
  id: string
  email: string
  password: string // In real app, this would be hashed
  firstName: string
  lastName: string
  role: 'SUPER_ADMIN' | 'PRINCIPAL' | 'ADMIN' | 'TEACHER' | 'STUDENT' | 'PARENT' | 'FINANCE' | 'HR'
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED'
  avatar?: string
  phone?: string
  schoolId?: string
  lastLogin?: Date
  createdAt: Date
}

export interface School {
  id: string
  name: string
  code: string
  email: string
  phone: string
  address: string
  city: string
  country: string
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED'
  logo?: string
  studentCount: number
  teacherCount: number
  createdAt: Date
}

export interface Student {
  id: string
  userId: string
  schoolId: string
  admissionNumber: string
  classId: string
  className: string
  section: string
  rollNumber: number
  dateOfBirth: Date
  gender: 'MALE' | 'FEMALE' | 'OTHER'
  bloodGroup?: string
  parentId: string
  guardianName: string
  guardianPhone: string
  address: string
  status: 'ACTIVE' | 'GRADUATED' | 'TRANSFERRED' | 'SUSPENDED'
}

export interface Teacher {
  id: string
  userId: string
  schoolId: string
  employeeId: string
  departmentId: string
  departmentName: string
  qualification: string
  specialization: string
  experience: number
  subjects: string[]
  classes: string[]
  joinDate: Date
  salary: number
  status: 'ACTIVE' | 'ON_LEAVE' | 'RESIGNED'
}

export interface Class {
  id: string
  schoolId: string
  name: string
  section: string
  grade: number
  teacherId: string
  teacherName: string
  studentCount: number
  roomNumber: string
  subjects: string[]
}

export interface Subject {
  id: string
  name: string
  code: string
  classId: string
  teacherId: string
  teacherName: string
  credits: number
}

export interface Attendance {
  id: string
  studentId: string
  studentName: string
  classId: string
  date: Date
  status: 'PRESENT' | 'ABSENT' | 'LATE' | 'EXCUSED'
  remarks?: string
}

export interface Examination {
  id: string
  name: string
  type: 'MIDTERM' | 'FINAL' | 'QUIZ' | 'ASSIGNMENT' | 'PRACTICAL'
  subjectId: string
  subjectName: string
  classId: string
  className: string
  date: Date
  totalMarks: number
  passingMarks: number
  status: 'SCHEDULED' | 'ONGOING' | 'COMPLETED' | 'CANCELLED'
}

export interface ExamResult {
  id: string
  examId: string
  studentId: string
  studentName: string
  marksObtained: number
  totalMarks: number
  grade: string
  percentage: number
  rank?: number
}

export interface FeeStructure {
  id: string
  name: string
  classId: string
  className: string
  amount: number
  type: 'TUITION' | 'TRANSPORT' | 'LIBRARY' | 'LABORATORY' | 'SPORTS' | 'OTHER'
  dueDate: Date
  academicYear: string
}

export interface FeePayment {
  id: string
  studentId: string
  studentName: string
  feeStructureId: string
  feeName: string
  amount: number
  paidAmount: number
  dueDate: Date
  paidDate?: Date
  status: 'PENDING' | 'PARTIAL' | 'PAID' | 'OVERDUE'
  paymentMethod?: 'CASH' | 'CARD' | 'BANK_TRANSFER' | 'ONLINE'
  transactionId?: string
}

export interface Notification {
  id: string
  title: string
  message: string
  type: 'INFO' | 'WARNING' | 'SUCCESS' | 'ERROR' | 'ANNOUNCEMENT'
  targetRole?: string
  targetUserId?: string
  isRead: boolean
  createdAt: Date
}

export interface Timetable {
  id: string
  classId: string
  className: string
  dayOfWeek: number
  startTime: string
  endTime: string
  subjectId: string
  subjectName: string
  teacherId: string
  teacherName: string
  roomNumber: string
}

export interface Assignment {
  id: string
  title: string
  description: string
  subjectId: string
  subjectName: string
  classId: string
  className: string
  teacherId: string
  teacherName: string
  dueDate: Date
  totalMarks: number
  status: 'ACTIVE' | 'CLOSED' | 'GRADED'
  submissionCount: number
  totalStudents: number
}

export interface LeaveRequest {
  id: string
  userId: string
  userName: string
  userRole: string
  leaveType: 'SICK' | 'CASUAL' | 'ANNUAL' | 'MATERNITY' | 'PATERNITY' | 'UNPAID'
  startDate: Date
  endDate: Date
  reason: string
  status: 'PENDING' | 'APPROVED' | 'REJECTED'
  approvedBy?: string
  approvedDate?: Date
}

export interface Staff {
  id: string
  userId: string
  schoolId: string
  employeeId: string
  department: string
  designation: string
  joinDate: Date
  salary: number
  bankAccount?: string
  status: 'ACTIVE' | 'ON_LEAVE' | 'RESIGNED'
}

// ============================================
// MOCK DATA
// ============================================

export const mockUsers: User[] = [
  {
    id: 'user-1',
    email: 'superadmin@esms.com',
    password: 'admin123',
    firstName: 'System',
    lastName: 'Administrator',
    role: 'SUPER_ADMIN',
    status: 'ACTIVE',
    phone: '+1234567890',
    createdAt: new Date('2024-01-01'),
    lastLogin: new Date('2024-12-28'),
  },
  {
    id: 'user-2',
    email: 'principal@greenvalley.edu',
    password: 'principal123',
    firstName: 'Dr. Robert',
    lastName: 'Anderson',
    role: 'PRINCIPAL',
    status: 'ACTIVE',
    phone: '+1234567891',
    schoolId: 'school-1',
    createdAt: new Date('2024-01-15'),
    lastLogin: new Date('2024-12-28'),
  },
  {
    id: 'user-3',
    email: 'admin@greenvalley.edu',
    password: 'admin123',
    firstName: 'Jennifer',
    lastName: 'Martinez',
    role: 'ADMIN',
    status: 'ACTIVE',
    phone: '+1234567892',
    schoolId: 'school-1',
    createdAt: new Date('2024-02-01'),
    lastLogin: new Date('2024-12-28'),
  },
  {
    id: 'user-4',
    email: 'teacher@greenvalley.edu',
    password: 'teacher123',
    firstName: 'Sarah',
    lastName: 'Johnson',
    role: 'TEACHER',
    status: 'ACTIVE',
    phone: '+1234567893',
    schoolId: 'school-1',
    createdAt: new Date('2024-02-15'),
    lastLogin: new Date('2024-12-28'),
  },
  {
    id: 'user-5',
    email: 'student@greenvalley.edu',
    password: 'student123',
    firstName: 'Alex',
    lastName: 'Thompson',
    role: 'STUDENT',
    status: 'ACTIVE',
    phone: '+1234567894',
    schoolId: 'school-1',
    createdAt: new Date('2024-03-01'),
    lastLogin: new Date('2024-12-28'),
  },
  {
    id: 'user-6',
    email: 'parent@greenvalley.edu',
    password: 'parent123',
    firstName: 'Michael',
    lastName: 'Thompson',
    role: 'PARENT',
    status: 'ACTIVE',
    phone: '+1234567895',
    schoolId: 'school-1',
    createdAt: new Date('2024-03-01'),
    lastLogin: new Date('2024-12-27'),
  },
  {
    id: 'user-7',
    email: 'finance@greenvalley.edu',
    password: 'finance123',
    firstName: 'David',
    lastName: 'Williams',
    role: 'FINANCE',
    status: 'ACTIVE',
    phone: '+1234567896',
    schoolId: 'school-1',
    createdAt: new Date('2024-02-01'),
    lastLogin: new Date('2024-12-28'),
  },
  {
    id: 'user-8',
    email: 'hr@greenvalley.edu',
    password: 'hr123',
    firstName: 'Emily',
    lastName: 'Davis',
    role: 'HR',
    status: 'ACTIVE',
    phone: '+1234567897',
    schoolId: 'school-1',
    createdAt: new Date('2024-02-01'),
    lastLogin: new Date('2024-12-28'),
  },
  // Additional teachers
  {
    id: 'user-9',
    email: 'math.teacher@greenvalley.edu',
    password: 'teacher123',
    firstName: 'James',
    lastName: 'Wilson',
    role: 'TEACHER',
    status: 'ACTIVE',
    schoolId: 'school-1',
    createdAt: new Date('2024-03-01'),
  },
  {
    id: 'user-10',
    email: 'science.teacher@greenvalley.edu',
    password: 'teacher123',
    firstName: 'Maria',
    lastName: 'Garcia',
    role: 'TEACHER',
    status: 'ACTIVE',
    schoolId: 'school-1',
    createdAt: new Date('2024-03-01'),
  },
  // Additional students
  {
    id: 'user-11',
    email: 'emma.student@greenvalley.edu',
    password: 'student123',
    firstName: 'Emma',
    lastName: 'Brown',
    role: 'STUDENT',
    status: 'ACTIVE',
    schoolId: 'school-1',
    createdAt: new Date('2024-03-01'),
  },
  {
    id: 'user-12',
    email: 'liam.student@greenvalley.edu',
    password: 'student123',
    firstName: 'Liam',
    lastName: 'Miller',
    role: 'STUDENT',
    status: 'ACTIVE',
    schoolId: 'school-1',
    createdAt: new Date('2024-03-01'),
  },
]

export const mockSchools: School[] = [
  {
    id: 'school-1',
    name: 'Green Valley International School',
    code: 'GVIS001',
    email: 'info@greenvalley.edu',
    phone: '+1234567800',
    address: '123 Education Lane',
    city: 'San Francisco',
    country: 'USA',
    status: 'ACTIVE',
    studentCount: 1250,
    teacherCount: 85,
    createdAt: new Date('2024-01-01'),
  },
  {
    id: 'school-2',
    name: 'Sunrise Academy',
    code: 'SRA002',
    email: 'info@sunrise.edu',
    phone: '+1234567801',
    address: '456 Learning Street',
    city: 'Los Angeles',
    country: 'USA',
    status: 'ACTIVE',
    studentCount: 890,
    teacherCount: 62,
    createdAt: new Date('2024-02-15'),
  },
  {
    id: 'school-3',
    name: 'Mountain View School',
    code: 'MVS003',
    email: 'info@mountainview.edu',
    phone: '+1234567802',
    address: '789 Knowledge Ave',
    city: 'Denver',
    country: 'USA',
    status: 'ACTIVE',
    studentCount: 675,
    teacherCount: 45,
    createdAt: new Date('2024-03-20'),
  },
  {
    id: 'school-4',
    name: 'Riverside High School',
    code: 'RHS004',
    email: 'info@riverside.edu',
    phone: '+1234567803',
    address: '321 Scholar Blvd',
    city: 'Chicago',
    country: 'USA',
    status: 'ACTIVE',
    studentCount: 1450,
    teacherCount: 98,
    createdAt: new Date('2024-04-10'),
  },
  {
    id: 'school-5',
    name: 'Pacific Coast Academy',
    code: 'PCA005',
    email: 'info@pacific.edu',
    phone: '+1234567804',
    address: '567 Academic Way',
    city: 'Seattle',
    country: 'USA',
    status: 'INACTIVE',
    studentCount: 520,
    teacherCount: 35,
    createdAt: new Date('2024-05-01'),
  },
]

export const mockClasses: Class[] = [
  {
    id: 'class-1',
    schoolId: 'school-1',
    name: 'Grade 10',
    section: 'A',
    grade: 10,
    teacherId: 'user-4',
    teacherName: 'Sarah Johnson',
    studentCount: 32,
    roomNumber: 'R101',
    subjects: ['Mathematics', 'Physics', 'Chemistry', 'English', 'History'],
  },
  {
    id: 'class-2',
    schoolId: 'school-1',
    name: 'Grade 10',
    section: 'B',
    grade: 10,
    teacherId: 'user-9',
    teacherName: 'James Wilson',
    studentCount: 30,
    roomNumber: 'R102',
    subjects: ['Mathematics', 'Physics', 'Chemistry', 'English', 'History'],
  },
  {
    id: 'class-3',
    schoolId: 'school-1',
    name: 'Grade 11',
    section: 'A',
    grade: 11,
    teacherId: 'user-10',
    teacherName: 'Maria Garcia',
    studentCount: 28,
    roomNumber: 'R201',
    subjects: ['Mathematics', 'Physics', 'Chemistry', 'English', 'Biology'],
  },
  {
    id: 'class-4',
    schoolId: 'school-1',
    name: 'Grade 9',
    section: 'A',
    grade: 9,
    teacherId: 'user-4',
    teacherName: 'Sarah Johnson',
    studentCount: 35,
    roomNumber: 'R001',
    subjects: ['Mathematics', 'Science', 'English', 'History', 'Geography'],
  },
]

export const mockStudents: Student[] = [
  {
    id: 'student-1',
    userId: 'user-5',
    schoolId: 'school-1',
    admissionNumber: 'GV2024001',
    classId: 'class-1',
    className: 'Grade 10-A',
    section: 'A',
    rollNumber: 15,
    dateOfBirth: new Date('2009-05-15'),
    gender: 'MALE',
    bloodGroup: 'O+',
    parentId: 'user-6',
    guardianName: 'Michael Thompson',
    guardianPhone: '+1234567895',
    address: '456 Family Street, San Francisco',
    status: 'ACTIVE',
  },
  {
    id: 'student-2',
    userId: 'user-11',
    schoolId: 'school-1',
    admissionNumber: 'GV2024002',
    classId: 'class-1',
    className: 'Grade 10-A',
    section: 'A',
    rollNumber: 8,
    dateOfBirth: new Date('2009-08-22'),
    gender: 'FEMALE',
    bloodGroup: 'A+',
    parentId: 'parent-2',
    guardianName: 'Robert Brown',
    guardianPhone: '+1234567896',
    address: '789 Oak Avenue, San Francisco',
    status: 'ACTIVE',
  },
  {
    id: 'student-3',
    userId: 'user-12',
    schoolId: 'school-1',
    admissionNumber: 'GV2024003',
    classId: 'class-2',
    className: 'Grade 10-B',
    section: 'B',
    rollNumber: 12,
    dateOfBirth: new Date('2009-03-10'),
    gender: 'MALE',
    bloodGroup: 'B+',
    parentId: 'parent-3',
    guardianName: 'Susan Miller',
    guardianPhone: '+1234567897',
    address: '321 Pine Road, San Francisco',
    status: 'ACTIVE',
  },
]

export const mockTeachers: Teacher[] = [
  {
    id: 'teacher-1',
    userId: 'user-4',
    schoolId: 'school-1',
    employeeId: 'EMP001',
    departmentId: 'dept-1',
    departmentName: 'Science',
    qualification: 'M.Sc. Physics',
    specialization: 'Quantum Mechanics',
    experience: 8,
    subjects: ['Physics', 'Mathematics'],
    classes: ['Grade 10-A', 'Grade 9-A'],
    joinDate: new Date('2020-06-15'),
    salary: 65000,
    status: 'ACTIVE',
  },
  {
    id: 'teacher-2',
    userId: 'user-9',
    schoolId: 'school-1',
    employeeId: 'EMP002',
    departmentId: 'dept-1',
    departmentName: 'Mathematics',
    qualification: 'M.Sc. Mathematics',
    specialization: 'Applied Mathematics',
    experience: 12,
    subjects: ['Mathematics', 'Statistics'],
    classes: ['Grade 10-B', 'Grade 11-A'],
    joinDate: new Date('2018-03-01'),
    salary: 72000,
    status: 'ACTIVE',
  },
  {
    id: 'teacher-3',
    userId: 'user-10',
    schoolId: 'school-1',
    employeeId: 'EMP003',
    departmentId: 'dept-2',
    departmentName: 'Science',
    qualification: 'Ph.D. Biology',
    specialization: 'Molecular Biology',
    experience: 15,
    subjects: ['Biology', 'Chemistry'],
    classes: ['Grade 11-A', 'Grade 12-A'],
    joinDate: new Date('2015-08-20'),
    salary: 85000,
    status: 'ACTIVE',
  },
]

export const mockTimetable: Timetable[] = [
  // Monday
  { id: 'tt-1', classId: 'class-1', className: 'Grade 10-A', dayOfWeek: 1, startTime: '08:00', endTime: '08:45', subjectId: 'sub-1', subjectName: 'Mathematics', teacherId: 'user-4', teacherName: 'Sarah Johnson', roomNumber: 'R101' },
  { id: 'tt-2', classId: 'class-1', className: 'Grade 10-A', dayOfWeek: 1, startTime: '08:50', endTime: '09:35', subjectId: 'sub-2', subjectName: 'Physics', teacherId: 'user-4', teacherName: 'Sarah Johnson', roomNumber: 'Lab-1' },
  { id: 'tt-3', classId: 'class-1', className: 'Grade 10-A', dayOfWeek: 1, startTime: '09:40', endTime: '10:25', subjectId: 'sub-3', subjectName: 'English', teacherId: 'user-9', teacherName: 'James Wilson', roomNumber: 'R101' },
  { id: 'tt-4', classId: 'class-1', className: 'Grade 10-A', dayOfWeek: 1, startTime: '10:45', endTime: '11:30', subjectId: 'sub-4', subjectName: 'Chemistry', teacherId: 'user-10', teacherName: 'Maria Garcia', roomNumber: 'Lab-2' },
  { id: 'tt-5', classId: 'class-1', className: 'Grade 10-A', dayOfWeek: 1, startTime: '11:35', endTime: '12:20', subjectId: 'sub-5', subjectName: 'History', teacherId: 'user-9', teacherName: 'James Wilson', roomNumber: 'R101' },
  // Tuesday
  { id: 'tt-6', classId: 'class-1', className: 'Grade 10-A', dayOfWeek: 2, startTime: '08:00', endTime: '08:45', subjectId: 'sub-2', subjectName: 'Physics', teacherId: 'user-4', teacherName: 'Sarah Johnson', roomNumber: 'Lab-1' },
  { id: 'tt-7', classId: 'class-1', className: 'Grade 10-A', dayOfWeek: 2, startTime: '08:50', endTime: '09:35', subjectId: 'sub-1', subjectName: 'Mathematics', teacherId: 'user-4', teacherName: 'Sarah Johnson', roomNumber: 'R101' },
  { id: 'tt-8', classId: 'class-1', className: 'Grade 10-A', dayOfWeek: 2, startTime: '09:40', endTime: '10:25', subjectId: 'sub-4', subjectName: 'Chemistry', teacherId: 'user-10', teacherName: 'Maria Garcia', roomNumber: 'Lab-2' },
  { id: 'tt-9', classId: 'class-1', className: 'Grade 10-A', dayOfWeek: 2, startTime: '10:45', endTime: '11:30', subjectId: 'sub-3', subjectName: 'English', teacherId: 'user-9', teacherName: 'James Wilson', roomNumber: 'R101' },
  { id: 'tt-10', classId: 'class-1', className: 'Grade 10-A', dayOfWeek: 2, startTime: '11:35', endTime: '12:20', subjectId: 'sub-6', subjectName: 'Biology', teacherId: 'user-10', teacherName: 'Maria Garcia', roomNumber: 'Lab-3' },
  // Wednesday
  { id: 'tt-11', classId: 'class-1', className: 'Grade 10-A', dayOfWeek: 3, startTime: '08:00', endTime: '08:45', subjectId: 'sub-3', subjectName: 'English', teacherId: 'user-9', teacherName: 'James Wilson', roomNumber: 'R101' },
  { id: 'tt-12', classId: 'class-1', className: 'Grade 10-A', dayOfWeek: 3, startTime: '08:50', endTime: '09:35', subjectId: 'sub-1', subjectName: 'Mathematics', teacherId: 'user-4', teacherName: 'Sarah Johnson', roomNumber: 'R101' },
  { id: 'tt-13', classId: 'class-1', className: 'Grade 10-A', dayOfWeek: 3, startTime: '09:40', endTime: '10:25', subjectId: 'sub-2', subjectName: 'Physics', teacherId: 'user-4', teacherName: 'Sarah Johnson', roomNumber: 'Lab-1' },
  { id: 'tt-14', classId: 'class-1', className: 'Grade 10-A', dayOfWeek: 3, startTime: '10:45', endTime: '11:30', subjectId: 'sub-5', subjectName: 'History', teacherId: 'user-9', teacherName: 'James Wilson', roomNumber: 'R101' },
  { id: 'tt-15', classId: 'class-1', className: 'Grade 10-A', dayOfWeek: 3, startTime: '11:35', endTime: '12:20', subjectId: 'sub-4', subjectName: 'Chemistry', teacherId: 'user-10', teacherName: 'Maria Garcia', roomNumber: 'Lab-2' },
]

export const mockAttendance: Attendance[] = [
  { id: 'att-1', studentId: 'student-1', studentName: 'Alex Thompson', classId: 'class-1', date: new Date('2024-12-28'), status: 'PRESENT' },
  { id: 'att-2', studentId: 'student-2', studentName: 'Emma Brown', classId: 'class-1', date: new Date('2024-12-28'), status: 'PRESENT' },
  { id: 'att-3', studentId: 'student-3', studentName: 'Liam Miller', classId: 'class-2', date: new Date('2024-12-28'), status: 'ABSENT', remarks: 'Sick leave' },
  { id: 'att-4', studentId: 'student-1', studentName: 'Alex Thompson', classId: 'class-1', date: new Date('2024-12-27'), status: 'PRESENT' },
  { id: 'att-5', studentId: 'student-2', studentName: 'Emma Brown', classId: 'class-1', date: new Date('2024-12-27'), status: 'LATE', remarks: 'Bus delay' },
  { id: 'att-6', studentId: 'student-3', studentName: 'Liam Miller', classId: 'class-2', date: new Date('2024-12-27'), status: 'PRESENT' },
]

export const mockExaminations: Examination[] = [
  {
    id: 'exam-1',
    name: 'Mid-Term Examination',
    type: 'MIDTERM',
    subjectId: 'sub-1',
    subjectName: 'Mathematics',
    classId: 'class-1',
    className: 'Grade 10-A',
    date: new Date('2024-12-15'),
    totalMarks: 100,
    passingMarks: 40,
    status: 'COMPLETED',
  },
  {
    id: 'exam-2',
    name: 'Mid-Term Examination',
    type: 'MIDTERM',
    subjectId: 'sub-2',
    subjectName: 'Physics',
    classId: 'class-1',
    className: 'Grade 10-A',
    date: new Date('2024-12-16'),
    totalMarks: 100,
    passingMarks: 40,
    status: 'COMPLETED',
  },
  {
    id: 'exam-3',
    name: 'Weekly Quiz',
    type: 'QUIZ',
    subjectId: 'sub-3',
    subjectName: 'English',
    classId: 'class-1',
    className: 'Grade 10-A',
    date: new Date('2025-01-05'),
    totalMarks: 20,
    passingMarks: 8,
    status: 'SCHEDULED',
  },
  {
    id: 'exam-4',
    name: 'Final Examination',
    type: 'FINAL',
    subjectId: 'sub-1',
    subjectName: 'Mathematics',
    classId: 'class-1',
    className: 'Grade 10-A',
    date: new Date('2025-03-15'),
    totalMarks: 100,
    passingMarks: 40,
    status: 'SCHEDULED',
  },
]

export const mockExamResults: ExamResult[] = [
  { id: 'result-1', examId: 'exam-1', studentId: 'student-1', studentName: 'Alex Thompson', marksObtained: 85, totalMarks: 100, grade: 'A', percentage: 85, rank: 3 },
  { id: 'result-2', examId: 'exam-1', studentId: 'student-2', studentName: 'Emma Brown', marksObtained: 92, totalMarks: 100, grade: 'A+', percentage: 92, rank: 1 },
  { id: 'result-3', examId: 'exam-2', studentId: 'student-1', studentName: 'Alex Thompson', marksObtained: 78, totalMarks: 100, grade: 'B+', percentage: 78, rank: 5 },
  { id: 'result-4', examId: 'exam-2', studentId: 'student-2', studentName: 'Emma Brown', marksObtained: 88, totalMarks: 100, grade: 'A', percentage: 88, rank: 2 },
]

export const mockAssignments: Assignment[] = [
  {
    id: 'assign-1',
    title: 'Quadratic Equations Practice',
    description: 'Solve 20 problems on quadratic equations from Chapter 4',
    subjectId: 'sub-1',
    subjectName: 'Mathematics',
    classId: 'class-1',
    className: 'Grade 10-A',
    teacherId: 'user-4',
    teacherName: 'Sarah Johnson',
    dueDate: new Date('2025-01-02'),
    totalMarks: 20,
    status: 'ACTIVE',
    submissionCount: 18,
    totalStudents: 32,
  },
  {
    id: 'assign-2',
    title: 'Physics Lab Report',
    description: 'Write a lab report on the pendulum experiment conducted in class',
    subjectId: 'sub-2',
    subjectName: 'Physics',
    classId: 'class-1',
    className: 'Grade 10-A',
    teacherId: 'user-4',
    teacherName: 'Sarah Johnson',
    dueDate: new Date('2024-12-30'),
    totalMarks: 25,
    status: 'ACTIVE',
    submissionCount: 28,
    totalStudents: 32,
  },
  {
    id: 'assign-3',
    title: 'Essay on Climate Change',
    description: 'Write a 500-word essay on the effects of climate change',
    subjectId: 'sub-3',
    subjectName: 'English',
    classId: 'class-1',
    className: 'Grade 10-A',
    teacherId: 'user-9',
    teacherName: 'James Wilson',
    dueDate: new Date('2024-12-29'),
    totalMarks: 30,
    status: 'GRADED',
    submissionCount: 32,
    totalStudents: 32,
  },
]

export const mockFeeStructures: FeeStructure[] = [
  { id: 'fee-1', name: 'Tuition Fee - Q1', classId: 'class-1', className: 'Grade 10', amount: 5000, type: 'TUITION', dueDate: new Date('2025-01-15'), academicYear: '2024-25' },
  { id: 'fee-2', name: 'Transport Fee - Q1', classId: 'class-1', className: 'Grade 10', amount: 1500, type: 'TRANSPORT', dueDate: new Date('2025-01-15'), academicYear: '2024-25' },
  { id: 'fee-3', name: 'Library Fee', classId: 'class-1', className: 'Grade 10', amount: 500, type: 'LIBRARY', dueDate: new Date('2025-01-31'), academicYear: '2024-25' },
  { id: 'fee-4', name: 'Laboratory Fee', classId: 'class-1', className: 'Grade 10', amount: 800, type: 'LABORATORY', dueDate: new Date('2025-01-31'), academicYear: '2024-25' },
  { id: 'fee-5', name: 'Sports Fee', classId: 'class-1', className: 'Grade 10', amount: 600, type: 'SPORTS', dueDate: new Date('2025-02-15'), academicYear: '2024-25' },
]

export const mockFeePayments: FeePayment[] = [
  { id: 'pay-1', studentId: 'student-1', studentName: 'Alex Thompson', feeStructureId: 'fee-1', feeName: 'Tuition Fee - Q1', amount: 5000, paidAmount: 5000, dueDate: new Date('2025-01-15'), paidDate: new Date('2024-12-20'), status: 'PAID', paymentMethod: 'ONLINE', transactionId: 'TXN123456' },
  { id: 'pay-2', studentId: 'student-1', studentName: 'Alex Thompson', feeStructureId: 'fee-2', feeName: 'Transport Fee - Q1', amount: 1500, paidAmount: 1500, dueDate: new Date('2025-01-15'), paidDate: new Date('2024-12-20'), status: 'PAID', paymentMethod: 'ONLINE', transactionId: 'TXN123457' },
  { id: 'pay-3', studentId: 'student-1', studentName: 'Alex Thompson', feeStructureId: 'fee-3', feeName: 'Library Fee', amount: 500, paidAmount: 0, dueDate: new Date('2025-01-31'), status: 'PENDING' },
  { id: 'pay-4', studentId: 'student-2', studentName: 'Emma Brown', feeStructureId: 'fee-1', feeName: 'Tuition Fee - Q1', amount: 5000, paidAmount: 2500, dueDate: new Date('2025-01-15'), paidDate: new Date('2024-12-22'), status: 'PARTIAL', paymentMethod: 'BANK_TRANSFER', transactionId: 'TXN123458' },
  { id: 'pay-5', studentId: 'student-3', studentName: 'Liam Miller', feeStructureId: 'fee-1', feeName: 'Tuition Fee - Q1', amount: 5000, paidAmount: 0, dueDate: new Date('2025-01-15'), status: 'PENDING' },
]

export const mockNotifications: Notification[] = [
  { id: 'notif-1', title: 'Welcome to New Academic Year', message: 'We are excited to welcome all students and staff to the new academic year 2024-25.', type: 'ANNOUNCEMENT', isRead: false, createdAt: new Date('2024-12-28') },
  { id: 'notif-2', title: 'Mid-Term Results Published', message: 'Mid-term examination results have been published. Check your portal for details.', type: 'INFO', targetRole: 'STUDENT', isRead: false, createdAt: new Date('2024-12-27') },
  { id: 'notif-3', title: 'Fee Payment Reminder', message: 'Q1 fees are due by January 15, 2025. Please ensure timely payment.', type: 'WARNING', targetRole: 'PARENT', isRead: false, createdAt: new Date('2024-12-26') },
  { id: 'notif-4', title: 'Staff Meeting Scheduled', message: 'All teachers are requested to attend the staff meeting on January 2, 2025 at 3:00 PM.', type: 'INFO', targetRole: 'TEACHER', isRead: true, createdAt: new Date('2024-12-25') },
  { id: 'notif-5', title: 'Holiday Notice', message: 'School will remain closed from December 31 to January 1 for New Year celebrations.', type: 'ANNOUNCEMENT', isRead: true, createdAt: new Date('2024-12-24') },
]

export const mockLeaveRequests: LeaveRequest[] = [
  { id: 'leave-1', userId: 'user-4', userName: 'Sarah Johnson', userRole: 'TEACHER', leaveType: 'SICK', startDate: new Date('2024-12-20'), endDate: new Date('2024-12-21'), reason: 'Flu symptoms', status: 'APPROVED', approvedBy: 'Dr. Robert Anderson', approvedDate: new Date('2024-12-19') },
  { id: 'leave-2', userId: 'user-9', userName: 'James Wilson', userRole: 'TEACHER', leaveType: 'CASUAL', startDate: new Date('2025-01-10'), endDate: new Date('2025-01-12'), reason: 'Family function', status: 'PENDING' },
  { id: 'leave-3', userId: 'user-3', userName: 'Jennifer Martinez', userRole: 'ADMIN', leaveType: 'ANNUAL', startDate: new Date('2025-01-20'), endDate: new Date('2025-01-25'), reason: 'Vacation', status: 'PENDING' },
]

export const mockStaff: Staff[] = [
  { id: 'staff-1', userId: 'user-3', schoolId: 'school-1', employeeId: 'EMP-ADM-001', department: 'Administration', designation: 'Administrative Officer', joinDate: new Date('2022-06-01'), salary: 55000, bankAccount: '****1234', status: 'ACTIVE' },
  { id: 'staff-2', userId: 'user-7', schoolId: 'school-1', employeeId: 'EMP-FIN-001', department: 'Finance', designation: 'Finance Manager', joinDate: new Date('2021-03-15'), salary: 68000, bankAccount: '****5678', status: 'ACTIVE' },
  { id: 'staff-3', userId: 'user-8', schoolId: 'school-1', employeeId: 'EMP-HR-001', department: 'Human Resources', designation: 'HR Manager', joinDate: new Date('2020-09-01'), salary: 62000, bankAccount: '****9012', status: 'ACTIVE' },
]

// ============================================
// HELPER FUNCTIONS
// ============================================

export function getUserByEmail(email: string): User | undefined {
  return mockUsers.find(user => user.email === email)
}

export function getUserById(id: string): User | undefined {
  return mockUsers.find(user => user.id === id)
}

export function getSchoolById(id: string): School | undefined {
  return mockSchools.find(school => school.id === id)
}

export function getStudentByUserId(userId: string): Student | undefined {
  return mockStudents.find(student => student.userId === userId)
}

export function getTeacherByUserId(userId: string): Teacher | undefined {
  return mockTeachers.find(teacher => teacher.userId === userId)
}

export function getClassById(id: string): Class | undefined {
  return mockClasses.find(cls => cls.id === id)
}

export function getTimetableByClassId(classId: string): Timetable[] {
  return mockTimetable.filter(tt => tt.classId === classId)
}

export function getAttendanceByStudentId(studentId: string): Attendance[] {
  return mockAttendance.filter(att => att.studentId === studentId)
}

export function getAssignmentsByClassId(classId: string): Assignment[] {
  return mockAssignments.filter(assign => assign.classId === classId)
}

export function getExamResultsByStudentId(studentId: string): ExamResult[] {
  return mockExamResults.filter(result => result.studentId === studentId)
}

export function getFeePaymentsByStudentId(studentId: string): FeePayment[] {
  return mockFeePayments.filter(payment => payment.studentId === studentId)
}

export function getNotificationsByRole(role: string): Notification[] {
  return mockNotifications.filter(notif => !notif.targetRole || notif.targetRole === role)
}

export function getLeaveRequestsByUserId(userId: string): LeaveRequest[] {
  return mockLeaveRequests.filter(leave => leave.userId === userId)
}

// Statistics helpers
export function getSchoolStatistics() {
  return {
    totalSchools: mockSchools.length,
    activeSchools: mockSchools.filter(s => s.status === 'ACTIVE').length,
    totalStudents: mockSchools.reduce((sum, s) => sum + s.studentCount, 0),
    totalTeachers: mockSchools.reduce((sum, s) => sum + s.teacherCount, 0),
    totalRevenue: 2450000,
    monthlyGrowth: 12.5,
  }
}

export function getAttendanceStatistics(classId?: string) {
  const filtered = classId ? mockAttendance.filter(a => a.classId === classId) : mockAttendance
  const total = filtered.length
  const present = filtered.filter(a => a.status === 'PRESENT').length
  const absent = filtered.filter(a => a.status === 'ABSENT').length
  const late = filtered.filter(a => a.status === 'LATE').length
  
  return {
    total,
    present,
    absent,
    late,
    presentPercentage: total > 0 ? Math.round((present / total) * 100) : 0,
  }
}

export function getFinancialStatistics() {
  const totalFees = mockFeePayments.reduce((sum, p) => sum + p.amount, 0)
  const collected = mockFeePayments.reduce((sum, p) => sum + p.paidAmount, 0)
  const pending = totalFees - collected
  
  return {
    totalFees,
    collected,
    pending,
    collectionRate: Math.round((collected / totalFees) * 100),
    overduePayments: mockFeePayments.filter(p => p.status === 'OVERDUE').length,
    pendingPayments: mockFeePayments.filter(p => p.status === 'PENDING').length,
  }
}
