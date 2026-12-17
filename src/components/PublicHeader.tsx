import { useEffect, useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Compass,
  Globe,
  Home,
  LogIn,
  LogOut,
  Menu,
  Search,
  ShieldCheck,
  Store,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { usePortalData } from '../context/PortalDataContext';
import { UI_TEXT, tr } from '../data/translations';
import { SukmaLogo } from './SukmaLogo';

export function PublicHeader() {
  const { language, setLanguage } = useLanguage();
  const { role, currentUmkmId, logout } = useAuth();
  const { umkms } = usePortalData();
  const location = useLocation();
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const activeUmkm =
    role === 'umkm' ? umkms.find((u) => u.id === currentUmkmId) || umkms[0] : null;

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setSearchTerm(params.get('q') || '');
  }, [location.search]);

  useEffect(() => {
    setSidebarOpen(false);
    setMobileSearchOpen(false);
  }, [location.pathname]);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    setMobileSearchOpen(false);
    if (trimmed) {
      navigate(`/catalog?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/catalog');
    }
  };

  const navItems = [
    { to: '/', label: tr(UI_TEXT.nav.home, language), icon: Home },
    { to: '/catalog', label: tr(UI_TEXT.nav.catalog, language), icon: Compass },
    ...(role === 'admin'
      ? [
          {
            to: '/admin',
            label: language === 'id' ? 'Panel Admin' : 'Admin Panel',
            icon: ShieldCheck,
          },
        ]
      : [
          {
            to: '/umkm',
            label: language === 'id' ? 'Area UMKM' : 'MSME Area',
            icon: Store,
          },
        ]),
  ];

  const isActive = (to: string) =>
    to === '/' ? location.pathname === '/' : location.pathname.startsWith(to);

  const isHome = location.pathname === '/';

  const rightActionTarget =
    role === 'umkm' ? '/umkm' : role === 'admin' ? '/admin' : '/login';

  const rightActionLabel =
    role === 'umkm'
      ? language === 'id'
        ? 'Area UMKM'
        : 'MSME Area'
      : role === 'admin'
        ? language === 'id'
          ? 'Panel Admin'
          : 'Admin Panel'
        : 'Login';

  return (
    <>
      <header className={`sticky top-0 z-40 bg-white/95 backdrop-blur-sm ${isHome ? 'border-b border-[#e8ebe3]' : 'border-b border-[#d8dcd3]'}`}>
        <div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between gap-2 px-3 sm:h-16 sm:gap-4 sm:px-6">
          {/* Left: Burger Button (Mobile) + SUKMA Logo + Explore link (Desktop) */}
          <div className="flex min-w-0 items-center gap-2 sm:gap-3.5">
            <button
              type="button"
              onClick={() => {
                setSidebarOpen(true);
                setMobileSearchOpen(false);
              }}
              aria-label={language === 'id' ? 'Buka Menu Sidebar' : 'Open Sidebar Menu'}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f3f4ef] text-[#18241f] hover:bg-[#e4e7de] md:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>

            <Link
              to="/"
              aria-label="SUKMA — Jiwa UMKM Mandiraja, Siap Ekspor"
              className="flex shrink-0 items-center gap-2 rounded-[12px] pin-focus-ring"
            >
              <SukmaLogo variant="compact" />
              <span className="hidden xl:inline-block border-l border-[#d8dcd3] pl-2.5 text-[11px] font-semibold text-[#56615b]">
                {tr(UI_TEXT.tagline, language)}
              </span>
            </Link>

            <Link
              to="/catalog"
              className={`hidden md:inline-block text-[14px] font-semibold whitespace-nowrap shrink-0 px-3 py-2 rounded-[16px] transition-colors ${
                location.pathname.startsWith('/catalog')
                  ? 'bg-[#172922] text-white'
                  : 'text-[#18241f] hover:bg-[#f3f4ef]'
              }`}
            >
              {language === 'id' ? 'Jelajahi' : 'Explore'}
            </Link>
          </div>

          {/* Center: Pill Search Bar (Desktop) */}
          <form
            onSubmit={handleSearchSubmit}
            className="hidden md:flex flex-1 max-w-[400px] items-center"
          >
            <div className="relative w-full">
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#56615b]" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={
                  language === 'id'
                    ? 'Cari anyaman bambu, gula semut, keripik...'
                    : 'Search bamboo craft, coconut sugar, chips...'
                }
                className="h-11 w-full rounded-full bg-[#f3f4ef] pr-4 pl-11 text-[14px] text-[#18241f] placeholder:text-[#7a847c] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#235c45]"
              />
            </div>
          </form>

          {/* Right: Search Icon (Mobile) + Area UMKM link (Desktop) + Language (Desktop) + CTA */}
          <div className="flex items-center gap-1.5 shrink-0 sm:gap-2">
            <button
              type="button"
              onClick={() => setMobileSearchOpen((prev) => !prev)}
              aria-label="Search"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#f3f4ef] text-[#18241f] md:hidden"
            >
              <Search className="h-4 w-4" />
            </button>

            {role !== 'admin' && (
              <Link
                to="/umkm"
                className={`hidden lg:inline-block rounded-[16px] px-3 py-2 text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  isActive('/umkm')
                    ? 'text-[#235c45]'
                    : 'text-[#18241f] hover:bg-[#f3f4ef]'
                }`}
              >
                {language === 'id' ? 'Area UMKM' : 'MSME Area'}
              </Link>
            )}

            {/* Desktop language quick switch (Mobile language is inside Burger Sidebar) */}
            <button
              type="button"
              onClick={() => setLanguage(language === 'id' ? 'en' : 'id')}
              aria-label="Toggle Language"
              className="hidden md:inline-flex h-10 items-center gap-1.5 rounded-[16px] bg-[#f3f4ef] px-3 text-[13px] font-bold text-[#18241f] hover:bg-[#e4e7de] whitespace-nowrap"
            >
              <Globe className="h-3.5 w-3.5 text-[#235c45]" />
              <span>{language.toUpperCase()}</span>
            </button>

            <Link
              to={rightActionTarget}
              className="inline-flex h-9 items-center justify-center rounded-[14px] bg-[#235c45] px-3.5 text-[12px] font-bold text-white transition-colors hover:bg-[#194734] sm:h-10 sm:rounded-[16px] sm:px-4 sm:text-[14px] whitespace-nowrap shrink-0 pin-focus-ring"
            >
              {rightActionLabel}
            </Link>
          </div>
        </div>

        {/* Mobile expandable search bar */}
        {mobileSearchOpen && (
          <div className="border-t border-[#d8dcd3] bg-white px-3 py-2.5 md:hidden">
            <form onSubmit={handleSearchSubmit} className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#56615b]" />
              <input
                type="search"
                autoFocus
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={
                  language === 'id' ? 'Cari produk Mandiraja...' : 'Search Mandiraja products...'
                }
                className="h-10 w-full rounded-full bg-[#f3f4ef] pr-4 pl-10 text-[13px] text-[#18241f] placeholder:text-[#7a847c] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#235c45]"
              />
            </form>
          </div>
        )}
      </header>

      {/* Mobile / Android Slide-Over Burger Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          {/* Dark Scrim */}
          <div
            className="fixed inset-0 bg-[#172922]/55 transition-opacity"
            onClick={() => setSidebarOpen(false)}
          />

          {/* Left Slide-Over Sidebar Panel */}
          <aside className="relative z-10 flex h-full w-[278px] max-w-[85vw] flex-col justify-between overflow-y-auto bg-white p-4 shadow-[0_16px_48px_rgba(23,41,34,0.25)]">
            <div>
              <div className="flex items-start justify-between border-b border-[#d8dcd3] pb-3.5">
                <div className="min-w-0">
                  <SukmaLogo variant="compact" />
                  <p className="mt-1 text-[11px] font-semibold text-[#235c45]">
                    {tr(UI_TEXT.tagline, language)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  aria-label="Tutup Menu"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f3f4ef] text-[#18241f] hover:bg-[#e4e7de]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="mt-4 space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.to);
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setSidebarOpen(false)}
                      className={`flex items-center gap-2.5 rounded-[14px] px-3.5 py-2.5 text-[14px] font-semibold transition-colors ${
                        active
                          ? 'bg-[#235c45] text-white'
                          : 'text-[#18241f] hover:bg-[#f3f4ef]'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>

              {/* Language Selector inside Burger Sidebar */}
              <div className="mt-5 border-t border-[#d8dcd3] pt-4">
                <p className="mb-2 flex items-center gap-2 text-[11px] font-bold text-[#56615b]">
                  <Globe className="h-3.5 w-3.5 text-[#235c45]" />
                  <span>{language === 'id' ? 'Pilihan Bahasa' : 'Language'}</span>
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setLanguage('id')}
                    className={`rounded-full px-3 py-1.5 text-[12px] font-bold transition-colors ${
                      language === 'id'
                        ? 'bg-[#172922] text-white'
                        : 'bg-[#f3f4ef] text-[#18241f] hover:bg-[#e4e7de]'
                    }`}
                  >
                    Indonesia
                  </button>
                  <button
                    type="button"
                    onClick={() => setLanguage('en')}
                    className={`rounded-full px-3 py-1.5 text-[12px] font-bold transition-colors ${
                      language === 'en'
                        ? 'bg-[#172922] text-white'
                        : 'bg-[#f3f4ef] text-[#18241f] hover:bg-[#e4e7de]'
                    }`}
                  >
                    English
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Account Section inside Sidebar */}
            <div className="mt-5 space-y-2 border-t border-[#d8dcd3] pt-4">
              {role === 'guest' ? (
                <Link
                  to="/login"
                  onClick={() => setSidebarOpen(false)}
                  className="flex h-10 w-full items-center justify-center gap-2 rounded-[14px] bg-[#235c45] px-4 text-[13px] font-bold text-white hover:bg-[#194734]"
                >
                  <LogIn className="h-4 w-4" />
                  <span>{language === 'id' ? 'Login / Daftar Akun' : 'Login / Register'}</span>
                </Link>
              ) : (
                <>
                  {activeUmkm && (
                    <div className="rounded-[14px] bg-[#f3f4ef] px-3 py-2">
                      <p className="text-[11px] font-bold text-[#56615b]">
                        {language === 'id' ? 'Akun Aktif' : 'Signed in as'}
                      </p>
                      <p className="truncate text-[13px] font-bold text-[#18241f]">
                        {activeUmkm.businessName}
                      </p>
                      <p className="text-[11px] text-[#56615b]">Desa {activeUmkm.village}</p>
                    </div>
                  )}

                  {role === 'admin' && (
                    <div className="rounded-[14px] bg-[#f3f4ef] px-3 py-2">
                      <p className="text-[11px] font-bold text-[#56615b]">
                        {language === 'id' ? 'Akun Aktif' : 'Signed in as'}
                      </p>
                      <p className="truncate text-[13px] font-bold text-[#18241f]">
                        Admin Desa / Kecamatan
                      </p>
                    </div>
                  )}

                  <Link
                    to={role === 'admin' ? '/admin' : '/umkm'}
                    onClick={() => setSidebarOpen(false)}
                    className="flex h-10 w-full items-center justify-center rounded-[14px] bg-[#235c45] px-4 text-[13px] font-bold text-white hover:bg-[#194734]"
                  >
                    {role === 'admin'
                      ? language === 'id'
                        ? 'Buka Panel Admin'
                        : 'Open Admin Panel'
                      : language === 'id'
                        ? 'Buka Area UMKM Saya'
                        : 'Open My MSME Area'}
                  </Link>

                  <button
                    type="button"
                    onClick={() => {
                      logout();
                      setSidebarOpen(false);
                      navigate('/');
                    }}
                    className="flex h-9 w-full items-center justify-center gap-2 rounded-[14px] bg-[#e4e7de] px-4 text-[12px] font-bold text-[#18241f] hover:bg-[#ced4c6]"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>Logout</span>
                  </button>
                </>
              )}
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
