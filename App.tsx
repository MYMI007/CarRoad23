
import React, { Suspense, lazy } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { CustomerLayout, AdminLayout } from './components/Layout';
import { BookingProvider } from './BookingContext';
import { DataProvider } from './DataContext';
import { ThemeProvider } from './ThemeContext';
import { LanguageProvider } from './LanguageContext';
import { AuthProvider, useAuth } from './AuthContext';
import { ToastProvider } from './ToastContext';
import { ScrollToTop } from './components/ScrollToTop';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Loader2 } from 'lucide-react';

// Lazy Loaded Pages
const Home = lazy(() => import('./pages/Home').then(module => ({ default: module.Home })));
const Search = lazy(() => import('./pages/Search').then(module => ({ default: module.Search })));
const Details = lazy(() => import('./pages/Details').then(module => ({ default: module.Details })));
const Checkout = lazy(() => import('./pages/Checkout').then(module => ({ default: module.Checkout })));
const BookingLookup = lazy(() => import('./pages/BookingLookup').then(module => ({ default: module.BookingLookup })));
const Login = lazy(() => import('./pages/Login').then(module => ({ default: module.Login })));
const Signup = lazy(() => import('./pages/Signup').then(module => ({ default: module.Signup })));
const Terms = lazy(() => import('./pages/Legal').then(module => ({ default: module.Terms })));
const Privacy = lazy(() => import('./pages/Legal').then(module => ({ default: module.Privacy })));
const NotFound = lazy(() => import('./pages/NotFound').then(module => ({ default: module.NotFound })));
const Contact = lazy(() => import('./pages/Contact').then(module => ({ default: module.Contact })));
const Documentation = lazy(() => import('./pages/Documentation').then(module => ({ default: module.Documentation })));
const Profile = lazy(() => import('./pages/Profile').then(module => ({ default: module.Profile })));
const About = lazy(() => import('./pages/About').then(module => ({ default: module.About })));

// Admin Pages (Lazy)
const Dashboard = lazy(() => import('./pages/admin/Dashboard').then(module => ({ default: module.Dashboard })));
const AdminBookings = lazy(() => import('./pages/admin/Bookings').then(module => ({ default: module.AdminBookings })));
const AdminVehicles = lazy(() => import('./pages/admin/Vehicles').then(module => ({ default: module.AdminVehicles })));
const AdminVerification = lazy(() => import('./pages/admin/Verification').then(module => ({ default: module.AdminVerification })));
const AdminSettings = lazy(() => import('./pages/admin/Settings').then(module => ({ default: module.AdminSettings })));
const AdminIncidents = lazy(() => import('./pages/admin/Incidents').then(module => ({ default: module.AdminIncidents })));
const AdminReports = lazy(() => import('./pages/admin/Reports').then(module => ({ default: module.AdminReports })));
const ActivityLogs = lazy(() => import('./pages/admin/ActivityLogs').then(module => ({ default: module.ActivityLogs })));
const AdminInbox = lazy(() => import('./pages/admin/Inbox').then(module => ({ default: module.AdminInbox })));
const AdminCalendar = lazy(() => import('./pages/admin/Calendar').then(module => ({ default: module.AdminCalendar })));
const AdminCustomers = lazy(() => import('./pages/admin/Customers').then(module => ({ default: module.AdminCustomers })));

// Loading Spinner for Lazy Loading
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-brand-bg dark:bg-slate-950">
    <Loader2 className="w-10 h-10 text-brand-yellow animate-spin" />
  </div>
);

// Protected Route Wrapper with Role Check
const ProtectedRoute = ({ children, requiredRole }: { children?: React.ReactNode, requiredRole?: 'admin' | 'customer' }) => {
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // If a specific role is required (e.g., 'admin') and user doesn't have it
  if (requiredRole && user?.role !== requiredRole) {
      // If user is logged in as customer but tries to access admin, send home
      return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

const App = () => {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <ThemeProvider>
          <AuthProvider>
            <DataProvider>
              <BookingProvider>
                <ToastProvider>
                  <Router>
                    <ScrollToTop />
                    <Suspense fallback={<PageLoader />}>
                      <Routes>
                        {/* Public Customer Routes */}
                        <Route path="/" element={<CustomerLayout><Home /></CustomerLayout>} />
                        <Route path="/search" element={<CustomerLayout><Search /></CustomerLayout>} />
                        <Route path="/car/:id" element={<CustomerLayout><Details /></CustomerLayout>} />
                        <Route path="/checkout" element={<CustomerLayout><Checkout /></CustomerLayout>} />
                        <Route path="/my-booking" element={<CustomerLayout><BookingLookup /></CustomerLayout>} />
                        <Route path="/contact" element={<CustomerLayout><Contact /></CustomerLayout>} />
                        <Route path="/about" element={<CustomerLayout><About /></CustomerLayout>} />
                        <Route path="/docs" element={<Documentation />} />
                        
                        {/* Legal */}
                        <Route path="/terms" element={<CustomerLayout><Terms /></CustomerLayout>} />
                        <Route path="/privacy" element={<CustomerLayout><Privacy /></CustomerLayout>} />

                        {/* Auth */}
                        <Route path="/login" element={<Login />} />
                        <Route path="/signup" element={<Signup />} />
                        
                        {/* Customer Protected Routes */}
                        <Route path="/profile" element={
                          <ProtectedRoute requiredRole="customer">
                            <CustomerLayout><Profile /></CustomerLayout>
                          </ProtectedRoute>
                        } />

                        {/* Admin Routes (Protected - Admin Only) */}
                        <Route path="/admin" element={
                          <ProtectedRoute requiredRole="admin">
                            <AdminLayout><Dashboard /></AdminLayout>
                          </ProtectedRoute>
                        } />
                        <Route path="/admin/calendar" element={
                          <ProtectedRoute requiredRole="admin">
                            <AdminLayout><AdminCalendar /></AdminLayout>
                          </ProtectedRoute>
                        } />
                        <Route path="/admin/bookings" element={
                          <ProtectedRoute requiredRole="admin">
                            <AdminLayout><AdminBookings /></AdminLayout>
                          </ProtectedRoute>
                        } />
                        <Route path="/admin/vehicles" element={
                          <ProtectedRoute requiredRole="admin">
                            <AdminLayout><AdminVehicles /></AdminLayout>
                          </ProtectedRoute>
                        } />
                        <Route path="/admin/customers" element={
                          <ProtectedRoute requiredRole="admin">
                            <AdminLayout><AdminCustomers /></AdminLayout>
                          </ProtectedRoute>
                        } />
                        <Route path="/admin/reports" element={
                          <ProtectedRoute requiredRole="admin">
                            <AdminLayout><AdminReports /></AdminLayout>
                          </ProtectedRoute>
                        } />
                        <Route path="/admin/verification" element={
                          <ProtectedRoute requiredRole="admin">
                            <AdminLayout><AdminVerification /></AdminLayout>
                          </ProtectedRoute>
                        } />
                        <Route path="/admin/incidents" element={
                          <ProtectedRoute requiredRole="admin">
                            <AdminLayout><AdminIncidents /></AdminLayout>
                          </ProtectedRoute>
                        } />
                        <Route path="/admin/activity" element={
                          <ProtectedRoute requiredRole="admin">
                            <AdminLayout><ActivityLogs /></AdminLayout>
                          </ProtectedRoute>
                        } />
                        <Route path="/admin/inbox" element={
                          <ProtectedRoute requiredRole="admin">
                            <AdminLayout><AdminInbox /></AdminLayout>
                          </ProtectedRoute>
                        } />
                        <Route path="/admin/settings" element={
                          <ProtectedRoute requiredRole="admin">
                            <AdminLayout><AdminSettings /></AdminLayout>
                          </ProtectedRoute>
                        } />
                        
                        {/* 404 & Catch All - Redirect to Home */}
                        <Route path="/404" element={<NotFound />} />
                        <Route path="*" element={<Navigate to="/" replace />} />
                      </Routes>
                    </Suspense>
                  </Router>
                </ToastProvider>
              </BookingProvider>
            </DataProvider>
          </AuthProvider>
        </ThemeProvider>
      </LanguageProvider>
    </ErrorBoundary>
  );
};

export default App;
