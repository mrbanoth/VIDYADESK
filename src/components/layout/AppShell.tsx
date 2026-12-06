import React, { useMemo, useState } from 'react';
import {
  Award,
  Bell,
  BookOpen,
  Building2,
  Bus,
  CalendarDays,
  CheckCheck,
  CheckSquare,
  ChevronDown,
  ClipboardList,
  Compass,
  FileText,
  GraduationCap,
  LayoutDashboard,
  Lock,
  LogOut,
  Menu,
  MonitorCheck,
  Search,
  ShieldCheck,
  User,
  UserCheck,
  Users,
  Wallet,
  WifiOff,
  X,
} from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { MODULE_META } from '../../data/mockData';
import { ModuleId, RoleId } from '../../types/school';
import { Avatar } from '../ui/Avatar';
import { BrandLogo } from '../ui/BrandLogo';
import { PWAInstallButton } from '../pwa/PWAInstallButton';
import { AppTourOverlay } from '../tour/AppTourOverlay';

const MODULE_ICONS: Record<ModuleId, React.ComponentType<{ className?: string }>> = {
  dashboard: LayoutDashboard,
  profile: User,
  students: GraduationCap,
  teachers: Users,
  library: BookOpen,
  account: Wallet,
  class: Building2,
  subject: ClipboardList,
  routine: CalendarDays,
  attendance: CheckSquare,
  exam: Award,
  notice: FileText,
  transport: Bus,
  hostel: Building2,
  rbac: ShieldCheck,
};

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    activeRole,
    setActiveRole,
    personas,
    logout,
    currentUser,
    can,
    showLockedInSidebar,
    activeModule,
    navigate,
    students,
    teachers,
    books,
    notices,
    readNoticeIds,
    markNoticeRead,
    markAllNoticesRead,
    triggerLoadingPreview,
    isOffline,
    setOfflineSimulation,
    setSelectedStudentId,
  } = useSchool();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [stateMenuOpen, setStateMenuOpen] = useState(false);
  const [tourOpen, setTourOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.localStorage.getItem('vidyadesk_tour_seen_v2') !== '1';
  });

  const closeTour = () => {
    setTourOpen(false);
    try {
      window.localStorage.setItem('vidyadesk_tour_seen_v2', '1');
    } catch {
      // ignore storage errors
    }
  };

  const unreadCount = useMemo(
    () => notices.filter((n) => !readNoticeIds.includes(n.id)).length,
    [notices, readNoticeIds]
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const items: { label: string; sub: string; path: string; studentId?: string }[] = [];

    if (can('students', 'view')) {
      students.forEach((s) => {
        if (s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q)) {
          items.push({
            label: s.name,
            sub: `Student · ${s.className}-${s.section} · ${s.id}`,
            path: '/students',
            studentId: s.id,
          });
        }
      });
    }
    if (can('teachers', 'view')) {
      teachers.forEach((t) => {
        if (t.name.toLowerCase().includes(q) || t.department.toLowerCase().includes(q)) {
          items.push({
            label: t.name,
            sub: `Faculty · ${t.department}`,
            path: '/teachers',
          });
        }
      });
    }
    if (can('library', 'view')) {
      books.forEach((b) => {
        if (b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)) {
          items.push({
            label: b.title,
            sub: `Library · ${b.category}`,
            path: '/library',
          });
        }
      });
    }
    if (can('notice', 'view')) {
      notices.forEach((n) => {
        if (n.title.toLowerCase().includes(q)) {
          items.push({
            label: n.title,
            sub: `Notice · ${n.date}`,
            path: '/notice',
          });
        }
      });
    }

    return items.slice(0, 6);
  }, [searchQuery, students, teachers, books, notices, can]);

  const visibleModules = useMemo(() => {
    return MODULE_META.filter((m) => showLockedInSidebar || can(m.id, 'view'));
  }, [showLockedInSidebar, activeRole, can]);

  const handleNavClick = (path: string) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F7F8FC] text-slate-900 flex overflow-x-clip">
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-[70] lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Left Sidebar — Fixed to viewport on desktop & slide-over on smaller screens */}
      <aside
        className={`fixed inset-y-0 left-0 z-[80] h-[100dvh] w-64 bg-white border-r border-slate-200/80 flex flex-col justify-between transition-transform duration-200 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex flex-col min-h-0 flex-1">
          {/* Commercial Brand Logo Header */}
          <div className="h-14 lg:h-16 px-5 flex items-center justify-between border-b border-slate-100 shrink-0">
            <button
              type="button"
              onClick={() => handleNavClick('/')}
              className="text-left cursor-pointer focus:outline-none"
            >
              <BrandLogo size="md" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-3.5 py-4 space-y-1" aria-label="Primary Sidebar">
            {visibleModules.map((mod) => {
              const Icon = MODULE_ICONS[mod.id];
              const isActive = activeModule === mod.id;
              const allowed = can(mod.id, 'view');

              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => handleNavClick(mod.path)}
                  className={`w-full min-h-[42px] flex items-center justify-between gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#EFEAFF] text-[#5B46F6]'
                      : allowed
                      ? 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      : 'text-slate-400 hover:bg-slate-50'
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Icon
                      className={`w-[18px] h-[18px] shrink-0 ${
                        isActive ? 'text-[#5B46F6]' : allowed ? 'text-slate-400' : 'text-slate-300'
                      }`}
                    />
                    <span className="truncate">{mod.label}</span>
                  </span>
                  {!allowed && <Lock className="w-3.5 h-3.5 text-slate-300 shrink-0" />}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Campus Term & PWA Install Card */}
        <div className="p-3.5 border-t border-slate-100 shrink-0">
          <div className="rounded-2xl bg-gradient-to-br from-[#5B46F6] to-[#3B28CC] p-4 text-white space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-indigo-100">Term 2026–27</span>
              <UserCheck className="w-4 h-4 text-indigo-200" />
            </div>
            <p className="text-xs text-indigo-50 leading-relaxed">
              Signed in: <span className="font-semibold text-white">{currentUser.roleLabel}</span>
            </p>
            <div className="space-y-1.5">
              <PWAInstallButton />
              {can('rbac', 'view') ? (
                <button
                  type="button"
                  onClick={() => handleNavClick('/rbac')}
                  className="w-full min-h-[38px] py-1.5 px-3 rounded-xl bg-white text-[#4E38E8] text-xs font-semibold hover:bg-indigo-50 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Manage Roles &amp; RBAC
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => handleNavClick('/profile')}
                  className="w-full min-h-[38px] py-1.5 px-3 rounded-xl bg-white text-[#4E38E8] text-xs font-semibold hover:bg-indigo-50 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Open My Digital ID
                </button>
              )}
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col lg:pl-64">
        <header className="sticky top-0 z-30 h-14 lg:h-16 bg-white/95 backdrop-blur-sm border-b border-slate-200/80 px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-2.5 flex-1 min-w-0 max-w-md relative">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden min-h-[40px] px-2.5 sm:px-3 flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 shrink-0 cursor-pointer"
              aria-label="Open navigation menu"
            >
              <Menu className="w-4 h-4 text-[#5B46F6]" />
              <span className="text-xs font-semibold hidden xs:inline sm:inline">Menu</span>
            </button>

            <div className="relative flex-1 min-w-0">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                placeholder={
                  activeRole === 'student' || activeRole === 'parent'
                    ? 'Search books, notices...'
                    : 'Search students, books, notices...'
                }
                className="w-full h-10 pl-3.5 pr-9 rounded-xl bg-[#F7F8FC] border border-slate-200/80 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#5B46F6] focus:bg-white transition-colors"
              />
              <Search className="w-4 h-4 text-[#5B46F6] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />

              {searchFocused && searchQuery.trim().length > 0 && (
                <div className="absolute left-0 right-0 mt-2 bg-white border border-slate-200 rounded-2xl shadow-lg overflow-hidden z-50">
                  {searchResults.length > 0 ? (
                    <div className="divide-y divide-slate-100">
                      {searchResults.map((res, idx) => (
                        <button
                          key={`${res.path}-${idx}`}
                          type="button"
                          onMouseDown={() => {
                            navigate(res.path);
                            if (res.studentId) {
                              setTimeout(() => setSelectedStudentId(res.studentId!), 240);
                            }
                            setSearchQuery('');
                          }}
                          className="w-full px-4 py-2.5 text-left hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                          <p className="text-sm font-medium text-slate-900 truncate">{res.label}</p>
                          <p className="text-xs text-slate-500 truncate">{res.sub}</p>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="px-4 py-4 text-xs text-slate-500 text-center">
                      No permitted records found for &ldquo;{searchQuery}&rdquo;.
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <div className="hidden sm:block">
              <PWAInstallButton compact />
            </div>

            {/* Guided Product Tour Trigger */}
            <button
              type="button"
              onClick={() => {
                setTourOpen(true);
                setStateMenuOpen(false);
                setNotifOpen(false);
                setRoleDropdownOpen(false);
              }}
              className="min-h-[40px] px-2.5 sm:px-3 rounded-xl border border-indigo-200/90 bg-[#F8F6FF] text-[#5B46F6] hover:bg-[#EFEAFF] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
              title="Start Interactive Product Tour"
            >
              <Compass className="w-4 h-4 shrink-0" />
              <span className="hidden md:inline">Tour</span>
            </button>

            {/* UI States Preview */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setStateMenuOpen((v) => !v);
                  setNotifOpen(false);
                  setRoleDropdownOpen(false);
                }}
                className="min-h-[40px] px-2.5 sm:px-3 rounded-xl border border-slate-200/90 bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                title="Preview Loading, Offline, and 404 States"
              >
                <MonitorCheck className="w-4 h-4 text-slate-500" />
                <span className="hidden md:inline">UI States</span>
              </button>

              {stateMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white border border-slate-200 rounded-2xl shadow-lg p-1.5 z-50">
                  <div className="px-3 py-1.5 text-[11px] font-medium text-slate-400">
                    Preview System States
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setStateMenuOpen(false);
                      triggerLoadingPreview();
                    }}
                    className="w-full text-left px-3 py-2.5 rounded-xl text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    Simulate Loading Skeleton
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setStateMenuOpen(false);
                      setOfflineSimulation(!isOffline);
                    }}
                    className="w-full text-left px-3 py-2.5 rounded-xl text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center justify-between cursor-pointer"
                  >
                    <span>{isOffline ? 'Exit Offline Mode' : 'Simulate Offline Mode'}</span>
                    <WifiOff className="w-3.5 h-3.5 text-amber-600" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setStateMenuOpen(false);
                      navigate('/campus-unknown-wing');
                    }}
                    className="w-full text-left px-3 py-2.5 rounded-xl text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    Preview 404 Not Found Page
                  </button>
                </div>
              )}
            </div>

            {/* Avatar-Rich Notifications Popover */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((v) => !v);
                  setRoleDropdownOpen(false);
                  setStateMenuOpen(false);
                }}
                className="w-10 h-10 rounded-xl border border-slate-200/90 bg-white flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-slate-50 relative transition-colors cursor-pointer"
                aria-label="Open notifications"
              >
                <Bell className="w-[18px] h-[18px]" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#5B46F6] text-white text-[10px] font-mono font-bold flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden z-50">
                  <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-900">
                      Notifications ({unreadCount} unread)
                    </span>
                    <div className="flex items-center gap-3">
                      {unreadCount > 0 && (
                        <button
                          type="button"
                          onClick={markAllNoticesRead}
                          className="text-[11px] font-medium text-slate-500 hover:text-[#5B46F6] inline-flex items-center gap-1 cursor-pointer"
                        >
                          <CheckCheck className="w-3.5 h-3.5" />
                          Mark read
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setNotifOpen(false);
                          navigate('/notice');
                        }}
                        className="text-xs font-semibold text-[#5B46F6] hover:underline cursor-pointer"
                      >
                        View all
                      </button>
                    </div>
                  </div>
                  <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
                    {notices.slice(0, 4).map((n) => {
                      const isUnread = !readNoticeIds.includes(n.id);
                      return (
                        <button
                          key={n.id}
                          type="button"
                          onClick={() => {
                            markNoticeRead(n.id);
                            setNotifOpen(false);
                            navigate('/notice');
                          }}
                          className={`w-full px-4 py-3 text-left flex items-start gap-3 transition-colors cursor-pointer ${
                            isUnread ? 'bg-[#F8F6FF]/70 hover:bg-[#F3F0FF]' : 'hover:bg-slate-50'
                          }`}
                        >
                          <Avatar
                            src={n.authorAvatar}
                            name={n.author}
                            size="sm"
                            className="mt-0.5"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <p className="text-xs font-bold text-slate-900 truncate">
                                {n.author}
                              </p>
                              <span className="text-[10px] font-mono text-slate-400 shrink-0">
                                {n.date}
                              </span>
                            </div>
                            <p className="text-xs font-medium text-slate-800 line-clamp-1 mt-0.5">
                              {n.title}
                            </p>
                            <p className="text-[11px] text-slate-500 mt-0.5">
                              {n.authorRole || n.category} · {n.time}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Active Persona / Role Switcher & Sign Out */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setRoleDropdownOpen((v) => !v);
                  setNotifOpen(false);
                  setStateMenuOpen(false);
                }}
                className="min-h-[40px] flex items-center gap-2 pl-1 pr-2 py-1 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200/80 transition-colors cursor-pointer"
              >
                <Avatar src={currentUser.avatar} name={currentUser.name} size="sm" />
                <div className="hidden sm:block text-left">
                  <p className="text-xs font-semibold text-slate-900 leading-tight whitespace-nowrap">
                    {currentUser.name}
                  </p>
                  <p className="text-[11px] text-slate-500 leading-tight whitespace-nowrap">
                    {currentUser.roleLabel}
                  </p>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
              </button>

              {roleDropdownOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-white border border-slate-200 rounded-2xl shadow-xl p-2 z-50">
                  <button
                    type="button"
                    onClick={() => {
                      setRoleDropdownOpen(false);
                      navigate('/profile');
                    }}
                    className="w-full mb-2 px-3 py-2.5 rounded-xl bg-[#F7F8FC] hover:bg-indigo-50 text-left flex items-center justify-between cursor-pointer"
                  >
                    <span className="text-xs font-semibold text-slate-900">
                      Open End-to-End Profile &amp; ID
                    </span>
                    <User className="w-3.5 h-3.5 text-[#5B46F6]" />
                  </button>

                  <div className="px-3 py-1 text-[11px] font-medium text-slate-400">
                    Switch Role View
                  </div>
                  <div className="space-y-1">
                    {(Object.keys(personas) as RoleId[]).map((roleKey) => {
                      const persona = personas[roleKey];
                      const selected = activeRole === roleKey;
                      return (
                        <button
                          key={roleKey}
                          type="button"
                          onClick={() => {
                            setActiveRole(roleKey);
                            setRoleDropdownOpen(false);
                          }}
                          className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left transition-colors cursor-pointer ${
                            selected ? 'bg-[#EFEAFF]' : 'hover:bg-slate-50'
                          }`}
                        >
                          <Avatar src={persona.avatar} name={persona.name} size="sm" />
                          <div className="min-w-0 flex-1">
                            <p className={`text-xs font-semibold truncate ${selected ? 'text-[#5B46F6]' : 'text-slate-900'}`}>
                              {persona.name}
                            </p>
                            <p className="text-[11px] text-slate-500 truncate">{persona.roleLabel}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-2 pt-2 border-t border-slate-100 space-y-1">
                    {can('rbac', 'view') && (
                      <button
                        type="button"
                        onClick={() => {
                          setRoleDropdownOpen(false);
                          navigate('/rbac');
                        }}
                        className="w-full px-3 py-2 rounded-xl text-xs font-semibold text-[#5B46F6] hover:bg-indigo-50 text-left cursor-pointer"
                      >
                        Configure RBAC Matrix
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setRoleDropdownOpen(false);
                        logout();
                      }}
                      className="w-full px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 flex items-center justify-between cursor-pointer"
                    >
                      <span>Sign Out to Login Portal</span>
                      <LogOut className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Visible Top Quick-Menu Strip on Smaller Screens (< lg) so menu never hides down */}
        <nav
          aria-label="Mobile & Tablet Quick Navigation"
          className="lg:hidden sticky top-14 z-20 bg-white/95 backdrop-blur-sm border-b border-slate-200/80 px-3 py-2 flex items-center gap-1.5 overflow-x-auto"
        >
          {visibleModules.map((mod) => {
            const Icon = MODULE_ICONS[mod.id];
            const isActive = activeModule === mod.id;
            const allowed = can(mod.id, 'view');
            if (!allowed) return null;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => handleNavClick(mod.path)}
                className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#EFEAFF] text-[#5B46F6]'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{mod.id === 'dashboard' ? 'Home' : mod.label.replace('My ', '')}</span>
              </button>
            );
          })}
        </nav>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Interactive Product Tour with Skip Tour */}
      <AppTourOverlay open={tourOpen} onClose={closeTour} />
    </div>
  );
};
