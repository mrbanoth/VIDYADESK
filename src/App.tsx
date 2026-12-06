import React from 'react';
import { SchoolProvider, useSchool } from './context/SchoolContext';
import { AppShell } from './components/layout/AppShell';
import { DashboardSkeleton, TablePageSkeleton } from './components/ui/SkeletonViews';
import {
  AccessRestrictedView,
  NotFoundView,
  OfflineView,
} from './components/ui/SystemStates';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { ProfilePage } from './pages/ProfilePage';
import { StudentsPage } from './pages/StudentsPage';
import { TeachersPage } from './pages/TeachersPage';
import {
  AttendancePage,
  ClassPage,
  ExamPage,
  RoutinePage,
  SubjectPage,
} from './pages/AcademicsPages';
import {
  AccountPage,
  HostelPage,
  LibraryPage,
  NoticePage,
  TransportPage,
} from './pages/OperationsPages';
import { RbacPage } from './pages/RbacPage';
import { CreatorBadge } from './components/ui/CreatorBadge';

const ActiveScreen: React.FC = () => {
  const { activeModule, can, isLoading, isOffline } = useSchool();

  if (isOffline) {
    return <OfflineView />;
  }

  if (isLoading) {
    return activeModule === 'dashboard' ? <DashboardSkeleton /> : <TablePageSkeleton />;
  }

  if (activeModule === '404') {
    return <NotFoundView />;
  }

  if (!can(activeModule, 'view')) {
    return <AccessRestrictedView moduleId={activeModule} />;
  }

  switch (activeModule) {
    case 'dashboard':
      return <DashboardPage />;
    case 'profile':
      return <ProfilePage />;
    case 'students':
      return <StudentsPage />;
    case 'teachers':
      return <TeachersPage />;
    case 'library':
      return <LibraryPage />;
    case 'account':
      return <AccountPage />;
    case 'class':
      return <ClassPage />;
    case 'subject':
      return <SubjectPage />;
    case 'routine':
      return <RoutinePage />;
    case 'attendance':
      return <AttendancePage />;
    case 'exam':
      return <ExamPage />;
    case 'notice':
      return <NoticePage />;
    case 'transport':
      return <TransportPage />;
    case 'hostel':
      return <HostelPage />;
    case 'rbac':
      return <RbacPage />;
    default:
      return <NotFoundView />;
  }
};

const RootGate: React.FC = () => {
  const { isAuthenticated } = useSchool();

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return (
    <AppShell>
      <ActiveScreen />
    </AppShell>
  );
};

export default function App() {
  return (
    <SchoolProvider>
      <RootGate />
      <CreatorBadge />
    </SchoolProvider>
  );
}
