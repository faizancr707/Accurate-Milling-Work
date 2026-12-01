import { useState } from 'react';
import { Link, Navigate, Outlet, useLocation } from 'react-router-dom';
import {
  BarChart3,
  ClipboardList,
  Cog,
  FileSpreadsheet,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Users,
  X,
  ExternalLink,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const ADMIN_NAV = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, exact: true },
  { to: '/admin/enquiries', label: 'Enquiries', icon: Inbox },
  { to: '/admin/customers', label: 'Customers', icon: Users },
  { to: '/admin/quotations', label: 'Quotations', icon: FileSpreadsheet },
  { to: '/admin/jobs', label: 'Job Orders', icon: ClipboardList },
  { to: '/admin/reports', label: 'Reports', icon: BarChart3 },
];

export function AdminLayout() {
  const { user, loading, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-azure-900">
        <p className="text-sm font-semibold">Loading Accurate Milling Works Admin...</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/admin/login" replace />;
  }

  const isActive = (path: string, exact?: boolean) =>
    exact ? location.pathname === path : location.pathname.startsWith(path);

  return (
    <div className="flex min-h-screen bg-slate-100">
      {/* Sidebar */}
      <aside
        className={`no-print fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-azure-950 text-white transition-transform lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-azure-800 px-5 py-4">
          <Link to="/admin" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-500 text-azure-950">
              <Cog className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <span className="block font-display text-sm font-bold text-white">Accurate Milling</span>
              <span className="block text-[10px] uppercase tracking-widest text-orange-300">
                Admin Operations
              </span>
            </div>
          </Link>
          <button
            type="button"
            aria-label="Close sidebar"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1.5 text-slate-300 hover:bg-azure-800 lg:hidden"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Admin navigation" className="flex-1 space-y-1 px-3 py-4">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.to, item.exact);
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? 'page' : undefined}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition ${
                  active
                    ? 'bg-orange-500 text-azure-950 font-semibold shadow-sm'
                    : 'text-slate-300 hover:bg-azure-800 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-azure-800 p-4">
          <div className="mb-3">
            <p className="truncate text-sm font-semibold text-white">{user.name}</p>
            <p className="truncate text-xs text-orange-300">{user.email}</p>
          </div>
          <div className="flex flex-col gap-2">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-azure-700 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-azure-800"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View Public Site</span>
            </Link>
            <button
              type="button"
              onClick={() => logout()}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-azure-800 px-3 py-2 text-xs font-semibold text-orange-200 hover:bg-red-600 hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="no-print flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 sm:px-6 lg:hidden">
          <button
            type="button"
            aria-label="Open sidebar"
            onClick={() => setSidebarOpen(true)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-slate-200 text-azure-900"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
          <span className="font-display text-sm font-bold text-azure-900">
            Accurate Milling Admin
          </span>
          <span className="w-10" />
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
