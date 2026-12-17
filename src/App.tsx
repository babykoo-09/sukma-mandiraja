import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { RoleGuard } from './components/RoleGuard';
import { AuthProvider } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import { PortalDataProvider } from './context/PortalDataContext';
import { CatalogPage } from './pages/CatalogPage';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { AdminCurationPage } from './pages/admin/AdminCurationPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminInquiriesPage } from './pages/admin/AdminInquiriesPage';
import { UmkmApplyPage } from './pages/umkm/UmkmApplyPage';
import { UmkmChecklistPage } from './pages/umkm/UmkmChecklistPage';
import { UmkmDashboardPage } from './pages/umkm/UmkmDashboardPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <PortalDataProvider>
          <BrowserRouter>
            <ScrollToTop />
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/catalog" element={<CatalogPage />} />
              <Route path="/catalog/:slug" element={<ProductDetailPage />} />
              <Route path="/login" element={<LoginPage />} />

              {/* Protected UMKM Routes */}
              <Route
                path="/umkm"
                element={
                  <RoleGuard requiredRole="umkm">
                    <UmkmDashboardPage />
                  </RoleGuard>
                }
              />
              <Route
                path="/umkm/checklist"
                element={
                  <RoleGuard requiredRole="umkm">
                    <UmkmChecklistPage />
                  </RoleGuard>
                }
              />
              <Route
                path="/umkm/apply"
                element={
                  <RoleGuard requiredRole="umkm">
                    <UmkmApplyPage />
                  </RoleGuard>
                }
              />

              {/* Protected Admin Kecamatan Routes */}
              <Route
                path="/admin"
                element={
                  <RoleGuard requiredRole="admin">
                    <AdminDashboardPage />
                  </RoleGuard>
                }
              />
              <Route
                path="/admin/curation"
                element={
                  <RoleGuard requiredRole="admin">
                    <AdminCurationPage />
                  </RoleGuard>
                }
              />
              <Route
                path="/admin/inquiries"
                element={
                  <RoleGuard requiredRole="admin">
                    <AdminInquiriesPage />
                  </RoleGuard>
                }
              />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </PortalDataProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}
