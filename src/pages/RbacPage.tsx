import React, { useState } from 'react';
import { Check, Lock, RotateCcw, ShieldCheck } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { MODULE_META, USER_PERSONAS } from '../data/mockData';
import { Avatar } from '../components/ui/Avatar';
import { PermissionAction, RoleId } from '../types/school';

const ACTIONS: PermissionAction[] = ['view', 'create', 'edit', 'export'];

export const RbacPage: React.FC = () => {
  const {
    activeRole,
    setActiveRole,
    permissions,
    togglePermission,
    resetPermissions,
    showLockedInSidebar,
    setShowLockedInSidebar,
    resetAllMockData,
  } = useSchool();

  const [editingRole, setEditingRole] = useState<RoleId>(activeRole);

  const rolesList = Object.keys(USER_PERSONAS) as RoleId[];
  const isAdminActive = activeRole === 'admin';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Role-Based Access Control (RBAC)
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Switch personas to test access boundaries or customize module permissions live
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setShowLockedInSidebar(!showLockedInSidebar)}
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            {showLockedInSidebar ? 'Sidebar: Show Locked Routes' : 'Sidebar: Hide Locked Routes'}
          </button>
          <button
            type="button"
            onClick={resetPermissions}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Matrix
          </button>
          <button
            type="button"
            onClick={resetAllMockData}
            className="px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 cursor-pointer"
          >
            Reset Demo Data
          </button>
        </div>
      </div>

      {/* Persona Switcher Cards */}
      <section className="space-y-3">
        <h2 className="text-sm font-bold text-slate-800">
          01. Active Persona Switcher (Test Any Role Instantly)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {rolesList.map((roleKey) => {
            const persona = USER_PERSONAS[roleKey];
            const isSelected = activeRole === roleKey;
            return (
              <button
                key={roleKey}
                type="button"
                onClick={() => {
                  setActiveRole(roleKey);
                  setEditingRole(roleKey);
                }}
                className={`text-left rounded-2xl p-4 border transition-all cursor-pointer flex items-center gap-3.5 ${
                  isSelected
                    ? 'bg-[#F3F0FF] border-[#5B46F6]'
                    : 'bg-white border-slate-200/80 hover:border-slate-300'
                }`}
              >
                <Avatar src={persona.avatar} name={persona.name} size="lg" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-bold text-slate-900 truncate">{persona.name}</p>
                    {isSelected && (
                      <span className="text-[11px] font-semibold text-[#5B46F6] shrink-0">
                        Active
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-medium text-[#5B46F6] mt-0.5">{persona.roleLabel}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5 truncate">
                    {persona.designation}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Permission Matrix Table */}
      <section className="bg-white border border-slate-200/80 rounded-2xl p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-[#5B46F6]" />
            <div>
              <h2 className="text-base font-bold text-slate-900">
                02. Module Permission Matrix
              </h2>
              <p className="text-xs text-slate-500">
                {isAdminActive
                  ? 'Principal mode active — click any cell to toggle live permissions.'
                  : 'Read-only preview. Switch to Principal & Admin above to modify permissions.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {rolesList.map((roleKey) => (
              <button
                key={roleKey}
                type="button"
                onClick={() => setEditingRole(roleKey)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium cursor-pointer ${
                  editingRole === roleKey
                    ? 'bg-[#5B46F6] text-white'
                    : 'bg-[#F7F8FC] text-slate-600 hover:text-slate-900'
                }`}
              >
                {USER_PERSONAS[roleKey].roleLabel}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-xs font-medium text-slate-400">
                <th className="pb-3 pr-4">Module</th>
                <th className="pb-3 pr-4">Group</th>
                {ACTIONS.map((act) => (
                  <th key={act} className="pb-3 text-center capitalize w-24">
                    {act}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {MODULE_META.map((mod) => {
                const modPerm = permissions[editingRole][mod.id];
                const lockProtected = editingRole === 'admin' && mod.id === 'rbac';
                return (
                  <tr key={mod.id} className="hover:bg-slate-50/70">
                    <td className="py-3 pr-4">
                      <p className="font-semibold text-slate-900">{mod.label}</p>
                      <p className="text-xs text-slate-400">{mod.description}</p>
                    </td>
                    <td className="py-3 pr-4 text-xs text-slate-500">{mod.group}</td>
                    {ACTIONS.map((act) => {
                      const enabled = modPerm[act];
                      const disabled = !isAdminActive || lockProtected;
                      return (
                        <td key={act} className="py-3 text-center">
                          <button
                            type="button"
                            disabled={disabled}
                            onClick={() => togglePermission(editingRole, mod.id, act)}
                            aria-label={`${mod.label} ${act} for ${editingRole}`}
                            className={`w-8 h-8 rounded-lg inline-flex items-center justify-center transition-colors ${
                              enabled
                                ? 'bg-[#EFEAFF] text-[#5B46F6]'
                                : 'bg-slate-100 text-slate-400'
                            } ${disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer hover:opacity-80'}`}
                          >
                            {enabled ? <Check className="w-4 h-4" /> : <Lock className="w-3.5 h-3.5" />}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
