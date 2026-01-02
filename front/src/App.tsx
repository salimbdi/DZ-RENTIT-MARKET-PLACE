"use client";
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./contexts/AuthContext";

// Import your pages
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import MarketplacePage from "./pages/MarketplacePage";
import ItemDetailsPage from "./pages/ItemDetailsPage";
import DashboardPage from "./pages/DashboardPage";
import HowItWorksPage from "./pages/HowItWorksPage";
import GuaranteePage from "./pages/GuaranteePage";
import FaqPage from "./pages/FaqPage";
import ContactPage from "./pages/ContactPage";
import ProfileOwner from "./pages/ProfileOwner";
import ProfileVisitor from "./pages/ProfileVisitor";
import VerifyEmailPage from "./pages/VerifyEmail";
import ChatPage from "./pages/ChatPage";
import AdminDashboard from "./pages/AdminDashboard";
// --- Protected Route Helper ---
// This replaces your "protect" function logic
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return <div className="flex items-center justify-center h-screen">Loading...</div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return <>{children}</>;
};

function App() {
  const { isAuthenticated } = useAuth();

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route
          path="/"
          element={
            <HomePage
              onNavigate={() => {}}
              onItemSelect={() => {}}
              onProfileClick={() => {}}
            />
          }
        />
        <Route path="/profileowner" element={<ProfileOwner />} />
        <Route path="/profilevisitor" element={<ProfileVisitor />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/verify-email" element={<VerifyEmailPage />} />
        <Route
          path="/how-it-works"
          element={<HowItWorksPage onNavigate={() => {}} />}
        />
        <Route
          path="/guarantee"
          element={<GuaranteePage onNavigate={() => {}} />}
        />
        <Route path="/faq" element={<FaqPage onNavigate={() => {}} />} />
        <Route
          path="/contact"
          element={<ContactPage onNavigate={() => {}} />}
        />
        <Route
          path="/marketplace"
          element={
            <MarketplacePage onNavigate={() => {}} onItemSelect={() => {}} />
          }
        />
        <Route
          path="/item/:id"
          element={
            <ItemDetailsPage
              onNavigate={() => {}}
              onBack={() => {}}
              onSelectItem={() => {}}
            />
          }
        />
        <Route
          path="/chat/:conversationId"
          element={
            <ProtectedRoute>
              <ChatPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/chat"
          element={
            <ProtectedRoute>
              <ChatPage />
            </ProtectedRoute>
          }
        />

        {/* Protected Dashboard Route */}
        <Route
          path="/dashboard/*"
          element={
            <ProtectedRoute>
              <DashboardPage onNavigate={() => {}} />
            </ProtectedRoute>
          }
        />

        {/* Admin Dashboard Route */}
        <Route path="/admin" element={<AdminDashboard />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
