import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, LogIn, ShieldCheck, Store, UserPlus } from 'lucide-react';
import { PublicHeader } from './PublicHeader';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import type { UserRole } from '../types';

interface RoleGuardProps {
  requiredRole: Exclude<UserRole, 'guest'>;
  children: ReactNode;
}

export function RoleGuard({ requiredRole, children }: RoleGuardProps) {
  const { role, loginAsUmkm, loginAsAdmin } = useAuth();
  const { language } = useLanguage();

  if (role === requiredRole) {
    return <>{children}</>;
  }

  const isUmkmTarget = requiredRole === 'umkm';
  const isCrossRole = role !== 'guest' && role !== requiredRole;

  return (
    <div className="flex min-h-screen flex-col bg-batik">
      <PublicHeader />

      <main className="mx-auto flex w-full max-w-[460px] flex-1 flex-col justify-center px-4 py-8 sm:py-12">
        <div className="rounded-[24px] border border-[#d8dcd3] bg-white p-5 shadow-[0_16px_48px_rgba(23,41,34,0.08)] sm:rounded-[32px] sm:p-8">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f3f4ef] text-[#235c45] sm:h-11 sm:w-11">
            {isUmkmTarget ? <Store className="h-5 w-5" /> : <ShieldCheck className="h-5 w-5" />}
          </div>

          <h1 className="mt-3.5 font-display text-[19px] font-semibold leading-[1.25] text-[#18241f] sm:mt-4 sm:text-[22px]">
            {isCrossRole
              ? isUmkmTarget
                ? language === 'id'
                  ? 'Akses Khusus Akun UMKM'
                  : 'MSME Account Only'
                : language === 'id'
                  ? 'Akses Khusus Akun Admin'
                  : 'Admin Account Only'
              : isUmkmTarget
                ? language === 'id'
                  ? 'Masuk ke Area UMKM Anda'
                  : 'Sign in to Your MSME Area'
                : language === 'id'
                  ? 'Login Admin Desa / Kecamatan'
                  : 'Village / District Admin Login'}
          </h1>

          <p className="mt-2 text-[13px] leading-[1.45] text-[#45514b] sm:text-[15px]">
            {isCrossRole
              ? isUmkmTarget
                ? language === 'id'
                  ? 'Anda sedang masuk sebagai Admin. Akun Admin hanya mengakses Beranda publik dan Panel Admin tanpa masuk ke halaman UMKM milik pengguna lain.'
                  : 'You are signed in as Admin. Admin accounts only access the public Home and Admin Panel, not other users MSME pages.'
                : language === 'id'
                  ? 'Anda sedang masuk sebagai Akun UMKM. Halaman kurasi ini khusus Admin Desa / Kecamatan.'
                  : 'You are signed in as an MSME user. This console is reserved for Admin curators.'
              : isUmkmTarget
                ? language === 'id'
                  ? 'Silakan login atau daftar akun terlebih dahulu untuk mengakses etalase produk, skor kesiapan ekspor, dan pengajuan fasilitasi usaha Anda.'
                  : 'Please log in or register an account first to manage your MSME products, export readiness score, and facilitation applications.'
                : language === 'id'
                  ? 'Halaman ini khusus kurator Admin Desa / Kecamatan. Silakan login terlebih dahulu.'
                  : 'This console is reserved for Admin curators. Please sign in first.'}
          </p>

          <div className="mt-5 flex flex-col gap-2.5 sm:mt-6">
            {isCrossRole ? (
              <Link
                to={role === 'admin' ? '/admin' : '/umkm'}
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-[14px] bg-[#235c45] px-4 text-[13px] font-bold text-white transition-colors hover:bg-[#194734] sm:h-11 sm:rounded-[16px] sm:text-[14px]"
              >
                <span>
                  {role === 'admin'
                    ? language === 'id'
                      ? 'Kembali ke Panel Admin'
                      : 'Back to Admin Panel'
                    : language === 'id'
                      ? 'Kembali ke Area UMKM Saya'
                      : 'Back to My MSME Area'}
                </span>
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-[14px] bg-[#235c45] px-4 text-[13px] font-bold text-white transition-colors hover:bg-[#194734] sm:h-11 sm:rounded-[16px] sm:text-[14px]"
                >
                  <LogIn className="h-4 w-4" />
                  <span>{language === 'id' ? 'Login ke Akun' : 'Log in'}</span>
                </Link>

                {isUmkmTarget ? (
                  <>
                    <Link
                      to="/login?tab=register"
                      className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-[14px] bg-[#172922] px-4 text-[13px] font-bold text-white transition-colors hover:bg-[#233d33] sm:h-11 sm:rounded-[16px] sm:text-[14px]"
                    >
                      <UserPlus className="h-4 w-4" />
                      <span>
                        {language === 'id' ? 'Daftar Akun UMKM Baru' : 'Register New MSME'}
                      </span>
                    </Link>

                    <button
                      type="button"
                      onClick={() => loginAsUmkm('umkm-1')}
                      className="mt-0.5 inline-flex h-9 w-full items-center justify-center gap-2 rounded-[14px] bg-[#f3f4ef] px-4 text-[12px] font-bold text-[#222925] transition-colors hover:bg-[#e4e7de] sm:h-10 sm:rounded-[16px] sm:text-[13px]"
                    >
                      <Store className="h-3.5 w-3.5 text-[#235c45]" />
                      <span>Masuk Demo Cepat: Kriya Bambu Lestari</span>
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={loginAsAdmin}
                    className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-[14px] bg-[#e4e7de] px-4 text-[13px] font-bold text-[#18241f] transition-colors hover:bg-[#ced4c6] sm:h-11 sm:rounded-[16px] sm:text-[14px]"
                  >
                    <ShieldCheck className="h-4 w-4 text-[#235c45]" />
                    <span>Masuk Demo: Admin Desa / Kecamatan</span>
                  </button>
                )}
              </>
            )}

            <Link
              to="/"
              className="mt-1.5 inline-flex items-center justify-center gap-1.5 text-[13px] font-bold text-[#235c45] hover:underline sm:text-[14px]"
            >
              <ArrowLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span>{language === 'id' ? 'Kembali ke Beranda' : 'Back to Home'}</span>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
