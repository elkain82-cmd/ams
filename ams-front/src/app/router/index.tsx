import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '@app/layout/MainLayout';
import AuthGuard from './guards/AuthGuard';
import LoginPage from '@pages/login/LoginPage';
import HomePage from '@pages/home/HomePage';
import { Suspense } from 'react';

// Loading fallback component
function PageLoader() {
  return (
    <div className="flex items-center justify-center h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2" style={{ borderColor: '#2A4B9B' }}></div>
    </div>
  );
}

export default function AppRouter() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          element={
            <AuthGuard>
              <MainLayout />
            </AuthGuard>
          }
        >
          <Route path="/" element={<HomePage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}

