import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import NavBar from "./components/layout/NavBar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import VerifyEmail from "./pages/VerifyEmail";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import UserRoutes from "./routes/UserRoutes";
import AdminRoutes from "./routes/AdminRoutes";
import Services from "./pages/Public/Services"; 
import CompanyInfo from "./pages/Public/CompanyInfo";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import AdminRoute from "./components/auth/AdminRoute";
import GuestRoute from "./routes/GuestRoute";
import Footer from "./components/layout/Footer";
import { ToastContainer } from "react-toastify";


export default function App() {
  return (
    <>
      <NavBar />
      <div className="container py-4">
        <Routes>
          {/* Public */}
          <Route path="/" element={<Home />} />

          <Route path="/login" element={
            <GuestRoute>
              <Login />
            </GuestRoute>
          } />

          <Route path="/register" element={
            <GuestRoute>
              <Register />
            </GuestRoute>
          } />

          <Route path="/forgot-password" element={
            <GuestRoute>
              <ForgotPassword />
            </GuestRoute>
          } />

          <Route path="/reset-password/:token" element={
            <GuestRoute>
              <ResetPassword />
            </GuestRoute>
          } />

          <Route path="/verify-email/:token" element={<VerifyEmail />} />
          <Route path="/services" element={<Services />} />
          <Route path="/info" element={<CompanyInfo />} />

          {/* User */}
          <Route
            path="/user/*"
            element={
              <ProtectedRoute>
                <UserRoutes />
              </ProtectedRoute>
            }
          />

          {/* Admin */}
          <Route
            path="/admin/*"
            element={
              <AdminRoute>
                <AdminRoutes />
              </AdminRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
         <ToastContainer /> 
      </div>
      <Footer />
    </>
  );
}

