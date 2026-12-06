import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  INITIAL_BOOKS,
  INITIAL_CLASSES,
  INITIAL_EXAMS,
  INITIAL_FEES,
  INITIAL_HOSTEL,
  INITIAL_NOTICES,
  INITIAL_RBAC_PERMISSIONS,
  INITIAL_ROUTINE,
  INITIAL_STUDENTS,
  INITIAL_SUBJECTS,
  INITIAL_TEACHERS,
  INITIAL_TRANSPORT,
  MODULE_META,
  USER_PERSONAS,
} from '../data/mockData';
import {
  AttendanceStatus,
  ClassRoomRecord,
  ExamScheduleItem,
  FeeRecord,
  HostelRoom,
  LibraryBook,
  ModuleId,
  NoticeItem,
  PermissionAction,
  RoleId,
  RolePermissions,
  RoutineSlot,
  StudentRecord,
  SubjectRecord,
  TeacherRecord,
  TransportRoute,
  UserPersona,
} from '../types/school';

interface SchoolContextValue {
  isAuthenticated: boolean;
  loginAsRole: (role: RoleId) => void;
  logout: () => void;

  activeRole: RoleId;
  setActiveRole: (role: RoleId) => void;
  personas: Record<RoleId, UserPersona>;
  currentUser: UserPersona;
  updateCurrentProfile: (updates: Partial<UserPersona>) => void;

  permissions: RolePermissions;
  togglePermission: (role: RoleId, module: ModuleId, action: PermissionAction) => void;
  resetPermissions: () => void;
  can: (module: ModuleId, action?: PermissionAction) => boolean;
  showLockedInSidebar: boolean;
  setShowLockedInSidebar: (val: boolean) => void;

  currentPath: string;
  activeModule: ModuleId | '404';
  navigate: (path: string) => void;
  isLoading: boolean;
  triggerLoadingPreview: () => void;
  isOffline: boolean;
  setOfflineSimulation: (offline: boolean) => void;
  selectedStudentId: string | null;
  setSelectedStudentId: (id: string | null) => void;

  students: StudentRecord[];
  addStudent: (
    student: Omit<StudentRecord, 'id'>,
    paymentDetails?: { amount: number; paidNow: boolean; method?: 'UPI' | 'NetBanking' | 'Cheque' | 'Cash' }
  ) => { studentId: string; feeId: string; receiptNo: string };
  updateStudent: (id: string, updates: Partial<StudentRecord>) => void;
  deleteStudent: (id: string) => void;
  updateStudentMarks: (studentId: string, subjectName: string, marks: number) => void;

  teachers: TeacherRecord[];
  addTeacher: (teacher: Omit<TeacherRecord, 'id'>) => void;
  updateTeacher: (id: string, updates: Partial<TeacherRecord>) => void;
  deleteTeacher: (id: string) => void;

  books: LibraryBook[];
  addBook: (book: Omit<LibraryBook, 'id'>) => void;
  updateBook: (id: string, updates: Partial<LibraryBook>) => void;
  deleteBook: (id: string) => void;
  toggleBookIssue: (bookId: string, borrowerName?: string) => void;

  fees: FeeRecord[];
  addFeeInvoice: (fee: Omit<FeeRecord, 'id' | 'receiptNo'>) => void;
  updateFee: (id: string, updates: Partial<FeeRecord>) => void;
  deleteFee: (id: string) => void;
  markFeePaid: (feeId: string, method: 'UPI' | 'NetBanking' | 'Cheque' | 'Cash', txnId?: string) => void;

  classes: ClassRoomRecord[];
  addClass: (cls: Omit<ClassRoomRecord, 'id'>) => void;
  updateClass: (id: string, updates: Partial<ClassRoomRecord>) => void;
  deleteClass: (id: string) => void;

  subjects: SubjectRecord[];
  addSubject: (subject: Omit<SubjectRecord, 'id'>) => void;
  updateSubject: (id: string, updates: Partial<SubjectRecord>) => void;
  deleteSubject: (id: string) => void;

  routine: RoutineSlot[];
  addRoutineSlot: (slot: Omit<RoutineSlot, 'id'>) => void;
  updateRoutineSlot: (id: string, updates: Partial<RoutineSlot>) => void;
  deleteRoutineSlot: (id: string) => void;

  exams: ExamScheduleItem[];
  addExam: (exam: Omit<ExamScheduleItem, 'id'>) => void;
  updateExam: (id: string, updates: Partial<ExamScheduleItem>) => void;
  deleteExam: (id: string) => void;

  notices: NoticeItem[];
  readNoticeIds: string[];
  markNoticeRead: (id: string) => void;
  markAllNoticesRead: () => void;
  addNotice: (notice: Omit<NoticeItem, 'id'>) => void;
  updateNotice: (id: string, updates: Partial<NoticeItem>) => void;
  deleteNotice: (id: string) => void;

  transportRoutes: TransportRoute[];
  addTransportRoute: (route: Omit<TransportRoute, 'id'>) => void;
  updateTransportRoute: (id: string, updates: Partial<TransportRoute>) => void;
  deleteTransportRoute: (id: string) => void;

  hostelRooms: HostelRoom[];
  addHostelRoom: (room: Omit<HostelRoom, 'id'>) => void;
  updateHostelRoom: (id: string, updates: Partial<HostelRoom>) => void;
  deleteHostelRoom: (id: string) => void;

  attendanceMap: Record<string, AttendanceStatus>;
  setAttendanceStatus: (studentId: string, status: AttendanceStatus) => void;

  resetAllMockData: () => void;
}

const SchoolContext = createContext<SchoolContextValue | null>(null);

const STORAGE_KEY = 'vidyadesk_state_v4';

export const SchoolProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [activeRole, setActiveRoleState] = useState<RoleId>('admin');
  const [personas, setPersonas] = useState<Record<RoleId, UserPersona>>(USER_PERSONAS);
  const [permissions, setPermissions] = useState<RolePermissions>(INITIAL_RBAC_PERMISSIONS);
  const [showLockedInSidebar, setShowLockedInSidebar] = useState<boolean>(false);
  const [readNoticeIds, setReadNoticeIds] = useState<string[]>(['NTC-04']);

  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname || '/';
    }
    return '/';
  });

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [manualOffline, setManualOffline] = useState<boolean>(false);
  const [browserOffline, setBrowserOffline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);

  const [students, setStudents] = useState<StudentRecord[]>(INITIAL_STUDENTS);
  const [teachers, setTeachers] = useState<TeacherRecord[]>(INITIAL_TEACHERS);
  const [books, setBooks] = useState<LibraryBook[]>(INITIAL_BOOKS);
  const [fees, setFees] = useState<FeeRecord[]>(INITIAL_FEES);
  const [classes, setClasses] = useState<ClassRoomRecord[]>(INITIAL_CLASSES);
  const [subjects, setSubjects] = useState<SubjectRecord[]>(INITIAL_SUBJECTS);
  const [routine, setRoutine] = useState<RoutineSlot[]>(INITIAL_ROUTINE);
  const [exams, setExams] = useState<ExamScheduleItem[]>(INITIAL_EXAMS);
  const [notices, setNotices] = useState<NoticeItem[]>(INITIAL_NOTICES);
  const [transportRoutes, setTransportRoutes] = useState<TransportRoute[]>(INITIAL_TRANSPORT);
  const [hostelRooms, setHostelRooms] = useState<HostelRoom[]>(INITIAL_HOSTEL);
  const [attendanceMap, setAttendanceMap] = useState<Record<string, AttendanceStatus>>(() => {
    const initial: Record<string, AttendanceStatus> = {};
    INITIAL_STUDENTS.forEach((s, idx) => {
      initial[s.id] = idx === 5 ? 'Late' : 'Present';
    });
    return initial;
  });
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (typeof parsed.isAuthenticated === 'boolean') setIsAuthenticated(parsed.isAuthenticated);
        if (parsed.activeRole && USER_PERSONAS[parsed.activeRole as RoleId]) {
          setActiveRoleState(parsed.activeRole);
        }
        if (parsed.personas) setPersonas(parsed.personas);
        if (parsed.permissions) setPermissions(parsed.permissions);
        if (Array.isArray(parsed.students)) setStudents(parsed.students);
        if (Array.isArray(parsed.teachers)) setTeachers(parsed.teachers);
        if (Array.isArray(parsed.books)) setBooks(parsed.books);
        if (Array.isArray(parsed.fees)) setFees(parsed.fees);
        if (Array.isArray(parsed.classes)) setClasses(parsed.classes);
        if (Array.isArray(parsed.subjects)) setSubjects(parsed.subjects);
        if (Array.isArray(parsed.routine)) setRoutine(parsed.routine);
        if (Array.isArray(parsed.exams)) setExams(parsed.exams);
        if (Array.isArray(parsed.notices)) setNotices(parsed.notices);
        if (Array.isArray(parsed.transportRoutes)) setTransportRoutes(parsed.transportRoutes);
        if (Array.isArray(parsed.hostelRooms)) setHostelRooms(parsed.hostelRooms);
        if (parsed.attendanceMap) setAttendanceMap(parsed.attendanceMap);
        if (Array.isArray(parsed.readNoticeIds)) setReadNoticeIds(parsed.readNoticeIds);
      }
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          isAuthenticated,
          activeRole,
          personas,
          permissions,
          students,
          teachers,
          books,
          fees,
          classes,
          subjects,
          routine,
          exams,
          notices,
          transportRoutes,
          hostelRooms,
          attendanceMap,
          readNoticeIds,
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [
    hydrated,
    isAuthenticated,
    activeRole,
    personas,
    permissions,
    students,
    teachers,
    books,
    fees,
    classes,
    subjects,
    routine,
    exams,
    notices,
    transportRoutes,
    hostelRooms,
    attendanceMap,
    readNoticeIds,
  ]);

  useEffect(() => {
    const handleOnline = () => setBrowserOffline(false);
    const handleOffline = () => setBrowserOffline(true);
    const handlePopState = () => setCurrentPath(window.location.pathname || '/');

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const navigate = (path: string) => {
    if (path === currentPath) return;
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', path);
    }
    setSelectedStudentId(null);
    setCurrentPath(path);
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 180);
  };

  const triggerLoadingPreview = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1800);
  };

  const setActiveRole = (role: RoleId) => {
    setActiveRoleState(role);
    setSelectedStudentId(null);
    const matched = MODULE_META.find((m) => m.path === (currentPath || '/'));
    if (matched && !permissions[role]?.[matched.id]?.view) {
      if (typeof window !== 'undefined') {
        window.history.pushState({}, '', '/');
      }
      setCurrentPath('/');
    }
  };

  const loginAsRole = (role: RoleId) => {
    setActiveRoleState(role);
    setIsAuthenticated(true);
    setSelectedStudentId(null);
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', '/');
    }
    setCurrentPath('/');
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 220);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setSelectedStudentId(null);
  };

  const currentUser = personas[activeRole];

  const updateCurrentProfile = (updates: Partial<UserPersona>) => {
    setPersonas((prev) => {
      const updated = { ...prev[activeRole], ...updates };
      if (updated.linkedStudentId && updates.avatar) {
        setStudents((stPrev) =>
          stPrev.map((s) =>
            s.id === updated.linkedStudentId
              ? { ...s, avatar: updates.avatar, name: updates.name || s.name }
              : s
          )
        );
      }
      if (updated.linkedTeacherId && updates.avatar) {
        setTeachers((tPrev) =>
          tPrev.map((t) =>
            t.id === updated.linkedTeacherId
              ? { ...t, avatar: updates.avatar, name: updates.name || t.name }
              : t
          )
        );
      }
      return { ...prev, [activeRole]: updated };
    });
  };

  const activeModule = useMemo<ModuleId | '404'>(() => {
    const normalized = currentPath === '' ? '/' : currentPath;
    const match = MODULE_META.find((m) => m.path === normalized);
    return match ? match.id : '404';
  }, [currentPath]);

  const can = (module: ModuleId, action: PermissionAction = 'view') => {
    return Boolean(permissions[activeRole]?.[module]?.[action]);
  };

  const togglePermission = (role: RoleId, module: ModuleId, action: PermissionAction) => {
    setPermissions((prev) => {
      const nextModule = { ...prev[role][module], [action]: !prev[role][module][action] };
      if (action === 'view' && !nextModule.view) {
        nextModule.create = false;
        nextModule.edit = false;
        nextModule.export = false;
      }
      if (action !== 'view' && nextModule[action]) {
        nextModule.view = true;
      }
      return {
        ...prev,
        [role]: {
          ...prev[role],
          [module]: nextModule,
        },
      };
    });
  };

  const resetPermissions = () => setPermissions(INITIAL_RBAC_PERMISSIONS);

  // Students CRUD
  const addStudent = (
    student: Omit<StudentRecord, 'id'>,
    paymentDetails?: { amount: number; paidNow: boolean; method?: 'UPI' | 'NetBanking' | 'Cheque' | 'Cash' }
  ) => {
    const num = Math.floor(700 + Math.random() * 299);
    const newId = `VD26${num}`;
    const feeAmount = paymentDetails?.amount ?? 32500;
    const paidNow = paymentDetails?.paidNow ?? student.feeStatus === 'Paid';
    const feeId = `FEE-${num}`;
    const receiptNo = paidNow ? `RCPT-26-${4400 + num}` : `INV-26-${4400 + num}`;

    const record: StudentRecord = {
      ...student,
      id: newId,
      feeStatus: paidNow ? 'Paid' : student.feeStatus || 'Pending',
      feeBalance: paidNow ? 0 : feeAmount,
    };

    setStudents((prev) => [record, ...prev]);
    setAttendanceMap((prev) => ({ ...prev, [newId]: 'Present' }));
    setFees((prev) => [
      {
        id: feeId,
        receiptNo,
        studentId: newId,
        studentName: record.name,
        className: `${record.className}-${record.section}`,
        term: 'Admission + Term 1',
        amount: feeAmount,
        paidAmount: paidNow ? feeAmount : 0,
        dueDate: '15 Dec 2026',
        paidDate: paidNow ? '06 Dec 2026' : undefined,
        status: paidNow ? 'Paid' : 'Pending',
        method: paidNow ? paymentDetails?.method || 'UPI' : undefined,
      },
      ...prev,
    ]);

    return { studentId: newId, feeId, receiptNo };
  };

  const updateStudent = (id: string, updates: Partial<StudentRecord>) => {
    setStudents((prev) => prev.map((s) => (s.id === id ? { ...s, ...updates } : s)));
  };

  const deleteStudent = (id: string) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
    if (selectedStudentId === id) setSelectedStudentId(null);
  };

  const updateStudentMarks = (studentId: string, subjectName: string, marks: number) => {
    setStudents((prev) =>
      prev.map((s) => {
        if (s.id !== studentId) return s;
        const nextScores = s.subjectScores.map((sc) =>
          sc.subject === subjectName ? { ...sc, marks: Math.min(sc.max, Math.max(0, marks)) } : sc
        );
        const total = nextScores.reduce((sum, sc) => sum + sc.marks, 0);
        const max = nextScores.reduce((sum, sc) => sum + sc.max, 0);
        return {
          ...s,
          subjectScores: nextScores,
          marksTotal: total,
          maxMarks: max,
          percentage: Math.round((total / max) * 100),
        };
      })
    );
  };

  // Teachers CRUD
  const addTeacher = (teacher: Omit<TeacherRecord, 'id'>) => {
    const newId = `TCH-${Math.floor(110 + Math.random() * 890)}`;
    setTeachers((prev) => [{ ...teacher, id: newId }, ...prev]);
  };

  const updateTeacher = (id: string, updates: Partial<TeacherRecord>) => {
    setTeachers((prev) => prev.map((t) => (t.id === id ? { ...t, ...updates } : t)));
  };

  const deleteTeacher = (id: string) => {
    setTeachers((prev) => prev.filter((t) => t.id !== id));
  };

  // Library CRUD
  const addBook = (book: Omit<LibraryBook, 'id'>) => {
    const newId = `BK-${Math.floor(100 + Math.random() * 899)}`;
    setBooks((prev) => [{ ...book, id: newId }, ...prev]);
  };

  const updateBook = (id: string, updates: Partial<LibraryBook>) => {
    setBooks((prev) => prev.map((b) => (b.id === id ? { ...b, ...updates } : b)));
  };

  const deleteBook = (id: string) => {
    setBooks((prev) => prev.filter((b) => b.id !== id));
  };

  const toggleBookIssue = (bookId: string, borrowerName?: string) => {
    setBooks((prev) =>
      prev.map((b) => {
        if (b.id !== bookId) return b;
        if (b.issuedTo) {
          return {
            ...b,
            availableCopies: Math.min(b.totalCopies, b.availableCopies + 1),
            issuedTo: undefined,
            dueDate: undefined,
          };
        }
        return {
          ...b,
          availableCopies: Math.max(0, b.availableCopies - 1),
          issuedTo: borrowerName || 'Ananya Reddy (VD26104)',
          dueDate: '22 Dec 2026',
        };
      })
    );
  };

  // Fees CRUD
  const addFeeInvoice = (fee: Omit<FeeRecord, 'id' | 'receiptNo'>) => {
    const num = Math.floor(100 + Math.random() * 899);
    const id = `FEE-${num}`;
    const receiptNo = fee.status === 'Paid' ? `RCPT-26-${4400 + num}` : `INV-26-${4400 + num}`;
    setFees((prev) => [{ ...fee, id, receiptNo }, ...prev]);
  };

  const updateFee = (id: string, updates: Partial<FeeRecord>) => {
    setFees((prev) => prev.map((f) => (f.id === id ? { ...f, ...updates } : f)));
  };

  const deleteFee = (id: string) => {
    setFees((prev) => prev.filter((f) => f.id !== id));
  };

  const markFeePaid = (
    feeId: string,
    method: 'UPI' | 'NetBanking' | 'Cheque' | 'Cash',
    _txnId?: string
  ) => {
    const targetFee = fees.find((f) => f.id === feeId);
    setFees((prev) =>
      prev.map((f) =>
        f.id === feeId
          ? {
              ...f,
              paidAmount: f.amount,
              status: 'Paid',
              paidDate: '06 Dec 2026',
              method,
              receiptNo: f.receiptNo.replace('INV-', 'RCPT-'),
            }
          : f
      )
    );
    if (targetFee) {
      setStudents((prev) =>
        prev.map((s) =>
          s.id === targetFee.studentId ? { ...s, feeStatus: 'Paid', feeBalance: 0 } : s
        )
      );
    }
  };

  // Classes CRUD
  const addClass = (cls: Omit<ClassRoomRecord, 'id'>) => {
    setClasses((prev) => [{ ...cls, id: `CLS-${Math.floor(100 + Math.random() * 899)}` }, ...prev]);
  };
  const updateClass = (id: string, updates: Partial<ClassRoomRecord>) => {
    setClasses((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)));
  };
  const deleteClass = (id: string) => {
    setClasses((prev) => prev.filter((c) => c.id !== id));
  };

  // Subjects CRUD
  const addSubject = (subject: Omit<SubjectRecord, 'id'>) => {
    setSubjects((prev) => [{ ...subject, id: `SUB-${Math.floor(100 + Math.random() * 899)}` }, ...prev]);
  };
  const updateSubject = (id: string, updates: Partial<SubjectRecord>) => {
    setSubjects((prev) => prev.map((s) => (s.id === id ? { ...s, ...updates } : s)));
  };
  const deleteSubject = (id: string) => {
    setSubjects((prev) => prev.filter((s) => s.id !== id));
  };

  // Routine CRUD
  const addRoutineSlot = (slot: Omit<RoutineSlot, 'id'>) => {
    setRoutine((prev) => [{ ...slot, id: `RT-${Math.floor(100 + Math.random() * 899)}` }, ...prev]);
  };
  const updateRoutineSlot = (id: string, updates: Partial<RoutineSlot>) => {
    setRoutine((prev) => prev.map((r) => (r.id === id ? { ...r, ...updates } : r)));
  };
  const deleteRoutineSlot = (id: string) => {
    setRoutine((prev) => prev.filter((r) => r.id !== id));
  };

  // Exams CRUD
  const addExam = (exam: Omit<ExamScheduleItem, 'id'>) => {
    setExams((prev) => [{ ...exam, id: `EX-${Math.floor(100 + Math.random() * 899)}` }, ...prev]);
  };
  const updateExam = (id: string, updates: Partial<ExamScheduleItem>) => {
    setExams((prev) => prev.map((e) => (e.id === id ? { ...e, ...updates } : e)));
  };
  const deleteExam = (id: string) => {
    setExams((prev) => prev.filter((e) => e.id !== id));
  };

  // Notices CRUD
  const addNotice = (notice: Omit<NoticeItem, 'id'>) => {
    const newId = `NTC-${Math.floor(10 + Math.random() * 890)}`;
    setNotices((prev) => [
      {
        ...notice,
        id: newId,
        authorAvatar: notice.authorAvatar || currentUser.avatar,
        authorRole: notice.authorRole || currentUser.roleLabel,
      },
      ...prev,
    ]);
  };

  const updateNotice = (id: string, updates: Partial<NoticeItem>) => {
    setNotices((prev) => prev.map((n) => (n.id === id ? { ...n, ...updates } : n)));
  };

  const deleteNotice = (id: string) => {
    setNotices((prev) => prev.filter((n) => n.id !== id));
  };

  const markNoticeRead = (id: string) => {
    setReadNoticeIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const markAllNoticesRead = () => {
    setReadNoticeIds(notices.map((n) => n.id));
  };

  // Transport CRUD
  const addTransportRoute = (route: Omit<TransportRoute, 'id'>) => {
    setTransportRoutes((prev) => [{ ...route, id: `TR-${Math.floor(100 + Math.random() * 899)}` }, ...prev]);
  };
  const updateTransportRoute = (id: string, updates: Partial<TransportRoute>) => {
    setTransportRoutes((prev) => prev.map((r) => (r.id === id ? { ...r, ...updates } : r)));
  };
  const deleteTransportRoute = (id: string) => {
    setTransportRoutes((prev) => prev.filter((r) => r.id !== id));
  };

  // Hostel CRUD
  const addHostelRoom = (room: Omit<HostelRoom, 'id'>) => {
    setHostelRooms((prev) => [{ ...room, id: `HR-${Math.floor(100 + Math.random() * 899)}` }, ...prev]);
  };
  const updateHostelRoom = (id: string, updates: Partial<HostelRoom>) => {
    setHostelRooms((prev) => prev.map((r) => (r.id === id ? { ...r, ...updates } : r)));
  };
  const deleteHostelRoom = (id: string) => {
    setHostelRooms((prev) => prev.filter((r) => r.id !== id));
  };

  const setAttendanceStatus = (studentId: string, status: AttendanceStatus) => {
    setAttendanceMap((prev) => ({ ...prev, [studentId]: status }));
  };

  const resetAllMockData = () => {
    setPersonas(USER_PERSONAS);
    setStudents(INITIAL_STUDENTS);
    setTeachers(INITIAL_TEACHERS);
    setBooks(INITIAL_BOOKS);
    setFees(INITIAL_FEES);
    setClasses(INITIAL_CLASSES);
    setSubjects(INITIAL_SUBJECTS);
    setRoutine(INITIAL_ROUTINE);
    setExams(INITIAL_EXAMS);
    setNotices(INITIAL_NOTICES);
    setTransportRoutes(INITIAL_TRANSPORT);
    setHostelRooms(INITIAL_HOSTEL);
    setPermissions(INITIAL_RBAC_PERMISSIONS);
    setActiveRoleState('admin');
    setManualOffline(false);
    navigate('/');
  };

  return (
    <SchoolContext.Provider
      value={{
        isAuthenticated,
        loginAsRole,
        logout,
        activeRole,
        setActiveRole,
        personas,
        currentUser,
        updateCurrentProfile,
        permissions,
        togglePermission,
        resetPermissions,
        can,
        showLockedInSidebar,
        setShowLockedInSidebar,
        currentPath,
        activeModule,
        navigate,
        isLoading,
        triggerLoadingPreview,
        isOffline: manualOffline || browserOffline,
        setOfflineSimulation: setManualOffline,
        selectedStudentId,
        setSelectedStudentId,
        students,
        addStudent,
        updateStudent,
        deleteStudent,
        updateStudentMarks,
        teachers,
        addTeacher,
        updateTeacher,
        deleteTeacher,
        books,
        addBook,
        updateBook,
        deleteBook,
        toggleBookIssue,
        fees,
        addFeeInvoice,
        updateFee,
        deleteFee,
        markFeePaid,
        classes,
        addClass,
        updateClass,
        deleteClass,
        subjects,
        addSubject,
        updateSubject,
        deleteSubject,
        routine,
        addRoutineSlot,
        updateRoutineSlot,
        deleteRoutineSlot,
        exams,
        addExam,
        updateExam,
        deleteExam,
        notices,
        readNoticeIds,
        markNoticeRead,
        markAllNoticesRead,
        addNotice,
        updateNotice,
        deleteNotice,
        transportRoutes,
        addTransportRoute,
        updateTransportRoute,
        deleteTransportRoute,
        hostelRooms,
        addHostelRoom,
        updateHostelRoom,
        deleteHostelRoom,
        attendanceMap,
        setAttendanceStatus,
        resetAllMockData,
      }}
    >
      {children}
    </SchoolContext.Provider>
  );
};

export const useSchool = () => {
  const ctx = useContext(SchoolContext);
  if (!ctx) throw new Error('useSchool must be used inside SchoolProvider');
  return ctx;
};
