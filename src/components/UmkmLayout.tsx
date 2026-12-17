import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckSquare, ClipboardList, FilePlus2, Home, LogOut, Store } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { usePortalData } from '../context/PortalDataContext';
import { SukmaLogo } from './SukmaLogo';

export function UmkmLayout({ children }: { children: ReactNode }) {
  const location = useLocation();
  const { currentUmkmId, logout } = useAuth();
  const { umkms } = usePortalData();

  const currentUmkm = umkms.find((u) => u.id === currentUmkmId) || umkms[0];

  const tabs = [
    { to: '/umkm', label: 'Dashboard', icon: ClipboardList },
    { to: '/umkm/checklist', label: 'Checklist', icon: CheckSquare },
    { to: '/umkm/apply', label: 'Ajukan', icon: FilePlus2 },
  ];

  return (
    <div className="min-h-screen bg-batik">
      <header className="sticky top-0 z-30 border-b border-[#d8dcd3] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-2 px-4 py-2.5 sm:gap-3 sm:px-6 sm:py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <Link to="/" className="shrink-0">
              <SukmaLogo variant="compact" />
            </Link>
            <div className="min-w-0 border-l border-[#d8dcd3] pl-2.5">
              <p className="truncate text-[12px] font-bold text-[#235c45] sm:text-[13px]">
                Area UMKM · {currentUmkm?.businessName}
              </p>
              <p className="truncate text-[11px] font-medium text-[#56615b]">
                Desa {currentUmkm?.village}, Mandiraja
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0 sm:gap-2">
            <Link
              to="/"
              className="inline-flex h-8 items-center gap-1 rounded-[12px] bg-[#f3f4ef] px-2.5 text-[11.5px] font-bold text-[#18241f] transition-colors hover:bg-[#e4e7de] sm:h-10 sm:rounded-[16px] sm:px-4 sm:text-[13px] whitespace-nowrap"
            >
              <Home className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">Kembali ke Beranda</span>
              <span className="sm:hidden">Beranda</span>
            </Link>
            <button
              type="button"
              onClick={logout}
              className="inline-flex h-8 items-center gap-1 rounded-[12px] bg-[#e4e7de] px-2.5 text-[11.5px] font-bold text-[#18241f] transition-colors hover:bg-[#ced4c6] sm:h-10 sm:rounded-[16px] sm:px-4 sm:text-[13px] whitespace-nowrap"
            >
              <LogOut className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Clean horizontally scrollable filter-chip tabs */}
        <div className="border-t border-[#d8dcd3] bg-white">
          <nav className="no-scrollbar mx-auto flex max-w-[1120px] items-center gap-2 overflow-x-auto px-4 py-2 sm:px-6 sm:py-2.5">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = location.pathname === tab.to;
              return (
                <Link
                  key={tab.to}
                  to={tab.to}
                  className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[12px] font-bold transition-colors whitespace-nowrap shrink-0 sm:h-9 sm:px-3.5 sm:text-[13px] ${
                    active
                      ? 'bg-[#235c45] text-white'
                      : 'bg-[#f3f4ef] text-[#18241f] hover:bg-[#e4e7de]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </Link>
              );
            })}
            <Link
              to="/catalog"
              className="ml-auto inline-flex h-8 items-center gap-1.5 rounded-full bg-[#f3f4ef] px-3 text-[11.5px] font-bold text-[#56615b] hover:bg-[#e4e7de] hover:text-[#18241f] sm:h-9 sm:px-3.5 sm:text-[12px] whitespace-nowrap shrink-0"
            >
              <Store className="h-3.5 w-3.5" />
              <span>Katalog</span>
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-[1120px] px-4 py-5 sm:px-6 sm:py-8">{children}</main>
    </div>
  );
}
