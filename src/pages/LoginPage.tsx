import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, LogOut, ShieldCheck, Store } from 'lucide-react';
import { PublicFooter } from '../components/PublicFooter';
import { PublicHeader } from '../components/PublicHeader';
import { SukmaLogo } from '../components/SukmaLogo';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { usePortalData } from '../context/PortalDataContext';
import { CATEGORY_LABELS, UI_TEXT, VILLAGES, tr } from '../data/translations';
import type { MandirajaVillage, ProductCategoryKey } from '../types';

const CATEGORY_KEYS: ProductCategoryKey[] = ['bamboo', 'food', 'sugar_spice', 'wood'];

export function LoginPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { language } = useLanguage();
  const { role, currentUmkmId, loginAsUmkm, loginAsAdmin, logout } = useAuth();
  const { umkms, registerDemoUmkm } = usePortalData();

  const [activeTab, setActiveTab] = useState<'login' | 'register'>(() =>
    searchParams.get('tab') === 'register' ? 'register' : 'login'
  );

  useEffect(() => {
    if (searchParams.get('tab') === 'register') {
      setActiveTab('register');
    }
  }, [searchParams]);

  const activeUmkm =
    role === 'umkm' ? umkms.find((u) => u.id === currentUmkmId) || umkms[0] : null;

  // Login form state
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Register form state
  const [businessName, setBusinessName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [village, setVillage] = useState<MandirajaVillage>('Somawangi');
  const [mainCategory, setMainCategory] = useState<ProductCategoryKey>('bamboo');
  const [sampleProductName, setSampleProductName] = useState('');
  const [phone, setPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regError, setRegError] = useState('');

  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!loginIdentifier.trim() || !loginPassword.trim()) {
      setLoginError(
        language === 'id'
          ? 'Masukkan email/nomor WhatsApp dan kata sandi demo.'
          : 'Please enter your email/WhatsApp and demo password.'
      );
      return;
    }

    const q = loginIdentifier.trim().toLowerCase();
    if (q.includes('admin')) {
      loginAsAdmin();
      navigate('/admin');
      return;
    }

    const matchedUmkm = umkms.find(
      (u) =>
        u.phone.toLowerCase().includes(q) ||
        u.businessName.toLowerCase().includes(q) ||
        u.ownerName.toLowerCase().includes(q)
    );

    loginAsUmkm(matchedUmkm ? matchedUmkm.id : 'umkm-1');
    navigate('/umkm');
  };

  const handleRegisterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!businessName.trim() || !ownerName.trim() || !phone.trim() || !regPassword.trim()) {
      setRegError(
        language === 'id'
          ? 'Harap lengkapi nama usaha, pemilik, kontak WhatsApp/Email, dan kata sandi.'
          : 'Please fill in business name, owner, WhatsApp/Email, and password.'
      );
      return;
    }

    const created = registerDemoUmkm({
      businessName,
      ownerName,
      village,
      phone,
      mainCategory,
      sampleProductName,
    });

    loginAsUmkm(created.id);
    navigate('/umkm');
  };

  return (
    <div className="flex min-h-screen flex-col bg-batik">
      <PublicHeader />

      <main className="mx-auto flex w-full max-w-[500px] flex-1 flex-col justify-center px-4 py-6 sm:py-12">
        <div className="mb-3 sm:mb-4">
          <Link
            to="/"
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#d8dcd3] bg-white px-3 text-[12px] font-bold text-[#18241f] hover:bg-[#f3f4ef] sm:h-9 sm:px-3.5 sm:text-[13px]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{language === 'id' ? 'Kembali ke Beranda' : 'Back to Home'}</span>
          </Link>
        </div>

        <div className="rounded-[20px] border border-[#e4e7de] bg-white/95 p-4 shadow-[0_16px_48px_rgba(23,41,34,0.08)] sm:rounded-[32px] sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <SukmaLogo variant="full" />
              <p className="mt-1.5 text-[12px] font-bold text-[#235c45] sm:text-[13px]">
                {tr(UI_TEXT.tagline, language)}
              </p>
            </div>
            <span className="rounded-full bg-[#f3f4ef] px-2.5 py-0.5 text-[10.5px] font-bold text-[#56615b] sm:px-3 sm:py-1 sm:text-[11px]">
              {language === 'id' ? 'Mode Demo Lokal' : 'Local Demo Mode'}
            </span>
          </div>

          <h1 className="mt-4 font-display text-[19px] font-bold leading-[1.2] tracking-[-0.4px] text-[#18241f] sm:text-[26px] sm:tracking-[-0.6px]">
            {activeTab === 'login'
              ? language === 'id'
                ? 'Masuk ke Portal SUKMA'
                : 'Sign in to SUKMA Portal'
              : language === 'id'
                ? 'Daftar Akun UMKM Baru'
                : 'Register New MSME Account'}
          </h1>
          <p className="mt-1 text-[13px] leading-[1.45] text-[#56615b] sm:mt-1.5 sm:text-[14px]">
            {language === 'id'
              ? 'Pendaftaran dan login tersimpan di browser Anda untuk simulasi alur UMKM & Admin Desa/Kecamatan.'
              : 'Login and registration are stored locally in your browser to demo MSME and Admin flows.'}
          </p>

          {role !== 'guest' && (
            <div className="mt-4 rounded-[14px] border border-[#d8dcd3] bg-[#f3f4ef] p-3.5 sm:rounded-[16px] sm:p-4">
              <p className="text-[11px] font-bold text-[#56615b] sm:text-[12px]">
                {language === 'id' ? 'Sesi Aktif Saat Ini' : 'Current Active Session'}
              </p>
              <p className="mt-0.5 text-[13px] font-bold text-[#18241f] sm:text-[14px]">
                {role === 'admin'
                  ? 'Admin Desa / Kecamatan Mandiraja'
                  : `${activeUmkm?.businessName} (Desa ${activeUmkm?.village})`}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                <Link
                  to={role === 'admin' ? '/admin' : '/umkm'}
                  className="inline-flex h-8 items-center justify-center rounded-[12px] bg-[#235c45] px-3 text-[12px] font-bold text-white hover:bg-[#194734] sm:h-9 sm:px-3.5"
                >
                  {role === 'admin' ? 'Buka Panel Admin' : 'Buka Area UMKM Saya'}
                </Link>
                <button
                  type="button"
                  onClick={logout}
                  className="inline-flex h-8 items-center justify-center rounded-[12px] bg-[#e4e7de] px-3 text-[12px] font-bold text-[#18241f] hover:bg-[#ced4c6] sm:h-9 sm:px-3.5"
                >
                  Logout
                </button>
              </div>
            </div>
          )}

          {/* Tabs: Masuk | Daftar Akun */}
          <div className="mt-4 grid grid-cols-2 gap-1.5 rounded-full bg-[#f3f4ef] p-1 sm:mt-5 sm:gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('login')}
              className={`h-9 rounded-full text-[12.5px] font-bold transition-colors sm:h-10 sm:text-[13px] ${
                activeTab === 'login' ? 'bg-[#172922] text-white' : 'text-[#18241f] hover:bg-[#e4e7de]'
              }`}
            >
              {language === 'id' ? 'Login' : 'Log in'}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('register')}
              className={`h-9 rounded-full text-[12.5px] font-bold transition-colors sm:h-10 sm:text-[13px] ${
                activeTab === 'register' ? 'bg-[#172922] text-white' : 'text-[#18241f] hover:bg-[#e4e7de]'
              }`}
            >
              {language === 'id' ? 'Daftar Akun' : 'Register'}
            </button>
          </div>

          {activeTab === 'login' ? (
            <>
              <form onSubmit={handleLoginSubmit} className="mt-6 space-y-4">
                {loginError && (
                  <div className="rounded-[16px] bg-[#fdf1ed] px-4 py-3 text-[13px] font-semibold text-[#9e3a20]">
                    {loginError}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="login-identifier"
                    className="mb-1.5 block text-[13px] font-semibold text-[#18241f]"
                  >
                    {language === 'id' ? 'Email / Nomor WhatsApp' : 'Email / WhatsApp'}
                  </label>
                  <input
                    id="login-identifier"
                    type="text"
                    value={loginIdentifier}
                    onChange={(e) => setLoginIdentifier(e.target.value)}
                    placeholder={
                      language === 'id'
                        ? 'umkm@mandiraja.id atau nama usaha'
                        : 'msme@mandiraja.id or business name'
                    }
                    className="pin-input h-11 w-full px-4 text-[14px] placeholder:text-[#7a847c]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="login-password"
                    className="mb-1.5 block text-[13px] font-semibold text-[#18241f]"
                  >
                    {language === 'id' ? 'Kata Sandi' : 'Password'}
                  </label>
                  <input
                    id="login-password"
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="pin-input h-11 w-full px-4 text-[14px] placeholder:text-[#7a847c]"
                  />
                </div>

                <button
                  type="submit"
                  className="h-11 w-full rounded-[16px] bg-[#235c45] px-4 text-[14px] font-bold text-white transition-colors hover:bg-[#194734] pin-focus-ring"
                >
                  {language === 'id' ? 'Masuk' : 'Log in'}
                </button>
              </form>

              {/* Quick 1-Click Demo Access */}
              <div className="mt-6 border-t border-[#d8dcd3] pt-5">
                <p className="text-[12px] font-bold text-[#56615b]">
                  {language === 'id'
                    ? 'Akses Cepat Akun Demo (Tanpa Ketik Password)'
                    : 'Quick Demo Account Access (1-Click)'}
                </p>

                <div className="mt-3 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      loginAsUmkm('umkm-1');
                      navigate('/umkm');
                    }}
                    className="flex h-11 w-full items-center justify-center gap-2 rounded-[16px] bg-[#f3f4ef] px-4 text-[13px] font-bold text-[#18241f] hover:bg-[#e4e7de]"
                  >
                    <Store className="h-4 w-4 text-[#235c45]" />
                    <span>Demo UMKM: Kriya Bambu Lestari</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      loginAsAdmin();
                      navigate('/admin');
                    }}
                    className="flex h-11 w-full items-center justify-center gap-2 rounded-[16px] bg-[#e4e7de] px-4 text-[13px] font-bold text-[#18241f] hover:bg-[#ced4c6]"
                  >
                    <ShieldCheck className="h-4 w-4 text-[#235c45]" />
                    <span>Demo Admin: Kecamatan Mandiraja</span>
                  </button>

                  {role !== 'guest' && (
                    <button
                      type="button"
                      onClick={() => {
                        logout();
                      }}
                      className="flex h-10 w-full items-center justify-center gap-2 rounded-[16px] bg-transparent px-4 text-[13px] font-bold text-[#56615b] hover:bg-[#f3f4ef] hover:text-[#18241f]"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>{language === 'id' ? 'Keluar dari Sesi Demo' : 'Log out Demo Session'}</span>
                    </button>
                  )}
                </div>
              </div>

              <p className="mt-5 text-center text-[13px] text-[#56615b]">
                {language === 'id' ? 'Belum punya akun UMKM?' : "Don't have an MSME account?"}{' '}
                <button
                  type="button"
                  onClick={() => setActiveTab('register')}
                  className="font-bold text-[#235c45] underline"
                >
                  {language === 'id' ? 'Daftar sekarang' : 'Register now'}
                </button>
              </p>
            </>
          ) : (
            <form onSubmit={handleRegisterSubmit} className="mt-6 space-y-4">
              {regError && (
                <div className="rounded-[16px] bg-[#fdf1ed] px-4 py-3 text-[13px] font-semibold text-[#9e3a20]">
                  {regError}
                </div>
              )}

              <div className="rounded-[16px] bg-[#dcf0e4]/75 px-4 py-3 text-[12px] font-medium text-[#16422e]">
                <span className="inline-flex items-center gap-1.5 font-bold">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  <span>Simulasi Pendaftaran Demo</span>
                </span>
                <p className="mt-0.5">
                  Akun baru langsung aktif untuk mengisi checklist kesiapan ekspor dan mengajukan
                  fasilitasi.
                </p>
              </div>

              <div>
                <label
                  htmlFor="reg-business"
                  className="mb-1.5 block text-[13px] font-semibold text-[#18241f]"
                >
                  Nama Usaha / UMKM *
                </label>
                <input
                  id="reg-business"
                  type="text"
                  required
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Contoh: Mebel Bambu Purwasaba"
                  className="pin-input h-11 w-full px-4 text-[14px] placeholder:text-[#7a847c]"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="reg-owner"
                    className="mb-1.5 block text-[13px] font-semibold text-[#18241f]"
                  >
                    Nama Pemilik *
                  </label>
                  <input
                    id="reg-owner"
                    type="text"
                    required
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    placeholder="Nama lengkap"
                    className="pin-input h-11 w-full px-4 text-[14px] placeholder:text-[#7a847c]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="reg-village"
                    className="mb-1.5 block text-[13px] font-semibold text-[#18241f]"
                  >
                    Desa Sentra *
                  </label>
                  <select
                    id="reg-village"
                    value={village}
                    onChange={(e) => setVillage(e.target.value as MandirajaVillage)}
                    className="pin-input h-11 w-full px-3 text-[14px]"
                  >
                    {VILLAGES.map((v) => (
                      <option key={v} value={v}>
                        Desa {v}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="reg-category"
                    className="mb-1.5 block text-[13px] font-semibold text-[#18241f]"
                  >
                    Kategori Produk *
                  </label>
                  <select
                    id="reg-category"
                    value={mainCategory}
                    onChange={(e) => setMainCategory(e.target.value as ProductCategoryKey)}
                    className="pin-input h-11 w-full px-3 text-[14px]"
                  >
                    {CATEGORY_KEYS.map((key) => (
                      <option key={key} value={key}>
                        {CATEGORY_LABELS[key].id}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="reg-phone"
                    className="mb-1.5 block text-[13px] font-semibold text-[#18241f]"
                  >
                    No. WhatsApp / Email *
                  </label>
                  <input
                    id="reg-phone"
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+62 812..."
                    className="pin-input h-11 w-full px-4 text-[14px] placeholder:text-[#7a847c]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="reg-product"
                  className="mb-1.5 block text-[13px] font-semibold text-[#18241f]"
                >
                  Nama Produk Utama (Opsional)
                </label>
                <input
                  id="reg-product"
                  type="text"
                  value={sampleProductName}
                  onChange={(e) => setSampleProductName(e.target.value)}
                  placeholder="Contoh: Keranjang Bambu Ekspor 3 Susun"
                  className="pin-input h-11 w-full px-4 text-[14px] placeholder:text-[#7a847c]"
                />
              </div>

              <div>
                <label
                  htmlFor="reg-password"
                  className="mb-1.5 block text-[13px] font-semibold text-[#18241f]"
                >
                  Buat Kata Sandi Demo *
                </label>
                <input
                  id="reg-password"
                  type="password"
                  required
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  placeholder="Minimal 6 karakter"
                  className="pin-input h-11 w-full px-4 text-[14px] placeholder:text-[#7a847c]"
                />
              </div>

              <button
                type="submit"
                className="h-11 w-full rounded-[16px] bg-[#235c45] px-4 text-[14px] font-bold text-white transition-colors hover:bg-[#194734] pin-focus-ring"
              >
                {language === 'id' ? 'Daftar & Masuk ke Portal UMKM' : 'Register & Enter MSME Portal'}
              </button>

              <p className="text-center text-[13px] text-[#56615b]">
                {language === 'id' ? 'Sudah memiliki akun?' : 'Already have an account?'}{' '}
                <button
                  type="button"
                  onClick={() => setActiveTab('login')}
                  className="font-bold text-[#235c45] underline"
                >
                  {language === 'id' ? 'Login di sini' : 'Log in here'}
                </button>
              </p>
            </form>
          )}
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
