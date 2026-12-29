import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { PropertyProvider } from './context/PropertyContext';
import Layout from './components/common/Layout';
import ErrorBoundary from './components/common/ErrorBoundary';
import ProtectedRoute from './components/common/ProtectedRoute';
import RoleBasedRoute from './components/common/RoleBasedRoute';

// Public Pages
import HomePage from './pages/HomePage';
import PropertiesPage from './pages/PropertiesPage';
import PropertyDetailPage from './pages/PropertyDetailPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

// Protected Pages
import ProfilePage from './pages/ProfilePage';
import ChangePasswordPage from './pages/ChangePasswordPage';
import DashboardPage from './pages/DashboardPage';
import MyPropertiesPage from './pages/MyPropertiesPage';
import AddPropertyPage from './pages/AddPropertyPage';
import EditPropertyPage from './pages/EditPropertyPage';
import FavoritesPage from './pages/FavoritesPage';
import MyEnquiriesPage from './pages/MyEnquiriesPage';
import EnquiriesReceivedPage from './pages/EnquiriesReceivedPage';
import RKDashboardPage from './pages/RKDashboardPage';

// Admin Pages
import AdminPanelPage from './pages/AdminPanelPage';
import UserManagementPage from './pages/UserManagementPage';
import PropertyModerationPage from './pages/PropertyModerationPage';
import SiteAnalyticsPage from './pages/SiteAnalyticsPage';

// Error Pages
import NotFoundPage from './pages/NotFoundPage';
import UnauthorizedPage from './pages/UnauthorizedPage';

import './styles/App.css';

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <PropertyProvider>
          <Layout>
            <Toaster 
              position="top-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: '#363636',
                  color: '#fff',
                },
              }}
            />
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/properties" element={<PropertiesPage />} />
              <Route path="/properties/:id" element={<PropertyDetailPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />

              {/* Protected Routes - All Users */}
              <Route path="/profile" element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              } />
              <Route path="/change-password" element={
                <ProtectedRoute>
                  <ChangePasswordPage />
                </ProtectedRoute>
              } />

              {/* Buyer Routes */}
              <Route path="/dashboard" element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              } />
              <Route path="/favorites" element={
                <ProtectedRoute>
                  <FavoritesPage />
                </ProtectedRoute>
              } />
              <Route path="/my-enquiries" element={
                <ProtectedRoute>
                  <MyEnquiriesPage />
                </ProtectedRoute>
              } />

              {/* RK (Property Owner) Routes */}
              <Route path="/rk-dashboard" element={
                <RoleBasedRoute allowedRoles={['rk', 'admin']}>
                  <RKDashboardPage />
                </RoleBasedRoute>
              } />
              <Route path="/my-properties" element={
                <RoleBasedRoute allowedRoles={['rk', 'admin']}>
                  <MyPropertiesPage />
                </RoleBasedRoute>
              } />
              <Route path="/add-property" element={
                <RoleBasedRoute allowedRoles={['rk', 'admin']}>
                  <AddPropertyPage />
                </RoleBasedRoute>
              } />
              <Route path="/edit-property/:id" element={
                <RoleBasedRoute allowedRoles={['rk', 'admin']}>
                  <EditPropertyPage />
                </RoleBasedRoute>
              } />
              <Route path="/enquiries-received" element={
                <RoleBasedRoute allowedRoles={['rk', 'admin']}>
                  <EnquiriesReceivedPage />
                </RoleBasedRoute>
              } />

              {/* Admin Routes */}
              <Route path="/admin" element={
                <RoleBasedRoute allowedRoles={['admin']}>
                  <AdminPanelPage />
                </RoleBasedRoute>
              } />
              <Route path="/admin/users" element={
                <RoleBasedRoute allowedRoles={['admin']}>
                  <UserManagementPage />
                </RoleBasedRoute>
              } />
              <Route path="/admin/properties" element={
                <RoleBasedRoute allowedRoles={['admin']}>
                  <PropertyModerationPage />
                </RoleBasedRoute>
              } />
              <Route path="/admin/analytics" element={
                <RoleBasedRoute allowedRoles={['admin']}>
                  <SiteAnalyticsPage />
                </RoleBasedRoute>
              } />

              {/* Error Routes */}
              <Route path="/unauthorized" element={<UnauthorizedPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Layout>
        </PropertyProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;