import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  BarChart3,
  ClipboardCheck,
  Home,
  Inbox,
  LogOut,
  RotateCcw,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { usePortalData } from '../context/PortalDataContext';
import { SukmaLogo } from './SukmaLogo';

interface AdminLayoutProps {
  breadcrumb: string;
  children: ReactNode;
}

export function AdminLayout({ breadcrumb, children }: AdminLayoutProps) {
  const location = useLocation();
  const { logout } = useAuth();
  const { tickets, inquiries, resetDemoData } = usePortalData();

  const pendingReviews = tickets.filter(
    (t) => t.status === 'Diajukan' || t.status === 'Review Kurator'
  ).length;
  const newInquiries = inquiries.filter((i) => i.status === 'Baru').length;

  const navItems = [
    { to: '/admin', label: 'Statistik', fullLabel: 'Statistik Kecamatan', icon: BarChart3 },
    {
      to: '/admin/curation',
      label: 'Kurasi',
      fullLabel: 'Kurasi & Publikasi',
      icon: ClipboardCheck,
      count: pendingReviews,
    },
    {
      to: '/admin/inquiries',
      label: 'Buyer RFQ',
      fullLabel: 'Permintaan Buyer',
      icon: Inbox,
      count: newInquiries,
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-batik lg:flex-row">
      {/* Desktop Sidebar & Mobile Header */}
      <aside className="border-b border-[#d8dcd3] bg-white lg:w-64 lg:shrink-0 lg:border-r lg:border-b-0">
        <div className="flex h-full flex-col justify-between p-3 sm:p-5">
          <div>
            <div className="flex items-center justify-between gap-2 border-b border-[#d8dcd3] pb-2.5 lg:block lg:pb-4">
              <div className="min-w-0">
                <Link to="/" className="inline-block">
                  <SukmaLogo variant="compact" />
                </Link>
                <p className="mt-1 truncate text-[11px] font-semibold text-[#235c45] sm:text-[12px]">
                  Panel Admin Desa / Kecamatan
                </p>
              </div>

              <div className="flex items-center gap-1.5 lg:hidden shrink-0">
                <Link
                  to="/"
                  className="inline-flex h-8 items-center gap-1 rounded-[12px] bg-[#f3f4ef] px-2.5 text-[11px] font-bold text-[#18241f] hover:bg-[#e4e7de] whitespace-nowrap"
                >
                  <Home className="h-3.5 w-3.5" />
                  <span>Beranda</span>
                </Link>
                <button
                  type="button"
                  onClick={logout}
                  className="inline-flex h-8 items-center gap-1 rounded-[12px] bg-[#e4e7de] px-2.5 text-[11px] font-bold text-[#18241f] hover:bg-[#ced4c6] whitespace-nowrap"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Logout</span>
                </button>
              </div>
            </div>

            <nav className="no-scrollbar mt-2.5 flex gap-1.5 overflow-x-auto lg:mt-4 lg:flex-col lg:overflow-visible">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = location.pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`flex items-center justify-between gap-2 rounded-full px-3 py-1.5 text-[12px] font-bold transition-colors whitespace-nowrap shrink-0 lg:rounded-[16px] lg:px-3.5 lg:py-2.5 lg:text-[14px] ${
                      active
                        ? 'bg-[#235c45] text-white'
                        : 'bg-[#f3f4ef] text-[#18241f] hover:bg-[#e4e7de] lg:bg-transparent'
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5 lg:gap-2">
                      <Icon className="h-3.5 w-3.5 shrink-0 lg:h-4 lg:w-4" />
                      <span className="lg:hidden">{item.label}</span>
                      <span className="hidden lg:inline">{item.fullLabel}</span>
                    </span>
                    {typeof item.count === 'number' && item.count > 0 && (
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums lg:px-2 lg:text-[11px] ${
                          active
                            ? 'bg-white text-[#235c45]'
                            : 'bg-[#235c45] text-white'
                        }`}
                      >
                        {item.count}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="mt-6 hidden space-y-1.5 border-t border-[#d8dcd3] pt-4 lg:block">
            <Link
              to="/"
              className="flex items-center gap-2 rounded-[16px] px-3 py-2 text-[13px] font-semibold text-[#222925] hover:bg-[#f3f4ef] hover:text-[#235c45]"
            >
              <Home className="h-4 w-4" />
              <span>Kembali ke Beranda</span>
            </Link>
            <button
              type="button"
              onClick={resetDemoData}
              className="flex w-full items-center gap-2 rounded-[16px] px-3 py-2 text-left text-[13px] font-semibold text-[#56615b] hover:bg-[#f3f4ef] hover:text-[#18241f]"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reset Data Simulasi</span>
            </button>
            <button
              type="button"
              onClick={logout}
              className="flex w-full items-center gap-2 rounded-[16px] px-3 py-2 text-left text-[13px] font-semibold text-[#222925] hover:bg-[#f3f4ef] hover:text-[#18241f]"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex flex-1 flex-col min-w-0">
        <header className="hidden border-b border-[#d8dcd3] bg-white/95 px-6 py-3.5 lg:block lg:px-8">
          <div className="flex items-center gap-2 text-[13px] text-[#56615b]">
            <span>SUKMA · Admin Desa / Kecamatan</span>
            <span aria-hidden="true">·</span>
            <span className="font-bold text-[#18241f]">{breadcrumb}</span>
          </div>
        </header>

        <main className="flex-1 p-3.5 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
