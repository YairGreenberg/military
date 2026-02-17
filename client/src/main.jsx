// // client/src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import SubmitComplaintPage from './pages/SubmitComplaintPage';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminComplaintsPage from './pages/AdminComplaintsPage';
import ProtectedRoute from './components/ProtectedRoute';
import './styles/app.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          {/* Public Routes */}
          <Route index element={<HomePage />} />
          <Route path="submit" element={<SubmitComplaintPage />} />
          <Route path="admin/login" element={<AdminLoginPage />} />

          {/* Protected Admin Routes */}
          <Route 
            path="admin" 
            element={
              <ProtectedRoute>
                <AdminComplaintsPage />
              </ProtectedRoute>
            } 
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);