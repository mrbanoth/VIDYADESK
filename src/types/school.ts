export type RoleId =
  | 'admin'
  | 'teacher'
  | 'student'
  | 'parent'
  | 'accountant'
  | 'librarian';

export type ModuleId =
  | 'dashboard'
  | 'profile'
  | 'students'
  | 'teachers'
  | 'library'
  | 'account'
  | 'class'
  | 'subject'
  | 'routine'
  | 'attendance'
  | 'exam'
  | 'notice'
  | 'transport'
  | 'hostel'
  | 'rbac';

export type PermissionAction = 'view' | 'create' | 'edit' | 'export';

export type RolePermissions = Record<
  RoleId,
  Record<ModuleId, Record<PermissionAction, boolean>>
>;

export interface UserPersona {
  id: string;
  role: RoleId;
  roleLabel: string;
  name: string;
  email: string;
  phone: string;
  bloodGroup: string;
  address: string;
  joinedDate: string;
  designation: string;
  avatar: string;
  linkedStudentId?: string;
  linkedTeacherId?: string;
  campus: string;
}

export interface StudentRecord {
  id: string;
  rollNo: string;
  name: string;
  avatar?: string;
  gender: 'Female' | 'Male';
  className: string;
  section: string;
  guardianName: string;
  guardianPhone: string;
  email: string;
  attendancePct: number;
  marksTotal: number;
  maxMarks: number;
  percentage: number;
  feeStatus: 'Paid' | 'Pending' | 'Overdue';
  feeBalance: number;
  transportRoute?: string;
  hostelRoom?: string;
  house: 'Aravalli' | 'Nilgiri' | 'Shivalik' | 'Udaygiri';
  admissionDate: string;
  subjectScores: { subject: string; marks: number; max: number }[];
}

export interface TeacherRecord {
  id: string;
  empId: string;
  name: string;
  avatar?: string;
  department: string;
  designation: string;
  qualification: string;
  email: string;
  phone: string;
  assignedClasses: string[];
  weeklyPeriods: number;
  experienceYears: number;
  salaryMonthly: number;
  status: 'Active' | 'On Leave';
}

export interface LibraryBook {
  id: string;
  isbn: string;
  title: string;
  author: string;
  category: 'Mathematics' | 'Science' | 'Literature' | 'English' | 'Computer Science' | 'Social Studies';
  totalCopies: number;
  availableCopies: number;
  digitalFilesCount: number;
  shelfCode: string;
  issuedTo?: string;
  dueDate?: string;
}

export interface FeeRecord {
  id: string;
  receiptNo: string;
  studentId: string;
  studentName: string;
  className: string;
  term: string;
  amount: number;
  paidAmount: number;
  dueDate: string;
  paidDate?: string;
  status: 'Paid' | 'Pending' | 'Overdue';
  method?: 'UPI' | 'NetBanking' | 'Cheque' | 'Cash';
}

export interface ClassRoomRecord {
  id: string;
  className: string;
  section: string;
  roomNo: string;
  floor: string;
  classTeacherName: string;
  classTeacherAvatar?: string;
  totalStudents: number;
  capacity: number;
  subjectsCount: number;
}

export interface SubjectRecord {
  id: string;
  code: string;
  name: string;
  department: string;
  classes: string;
  leadTeacher: string;
  weeklyHours: number;
  syllabusProgress: number;
  enrolledCount: number;
}

export interface RoutineSlot {
  id: string;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday';
  period: number;
  timeRange: string;
  className: string;
  section: string;
  subject: string;
  teacher: string;
  room: string;
}

export type AttendanceStatus = 'Present' | 'Absent' | 'Late';

export interface AttendanceRecord {
  studentId: string;
  date: string;
  status: AttendanceStatus;
  remarks?: string;
}

export interface ExamScheduleItem {
  id: string;
  title: string;
  className: string;
  subject: string;
  date: string;
  time: string;
  room: string;
  maxMarks: number;
  status: 'Scheduled' | 'Completed' | 'Results Published';
}

export interface NoticeItem {
  id: string;
  title: string;
  category: 'Urgent' | 'Academic' | 'Event' | 'Holiday' | 'Circular';
  date: string;
  time: string;
  audience: string;
  author: string;
  authorAvatar?: string;
  authorRole?: string;
  summary: string;
  pinned?: boolean;
}

export interface TransportRoute {
  id: string;
  routeNo: string;
  routeName: string;
  vehicleNo: string;
  driverName: string;
  driverPhone: string;
  capacity: number;
  occupied: number;
  departureTime: string;
  stops: { name: string; eta: string }[];
}

export interface HostelRoom {
  id: string;
  block: 'Narmada Bhavan (Boys)' | 'Godavari Bhavan (Girls)';
  roomNo: string;
  floor: string;
  capacity: number;
  occupied: number;
  wardenName: string;
  wardenPhone: string;
  occupants: string[];
  messStatus: 'Active' | 'Maintenance';
}
