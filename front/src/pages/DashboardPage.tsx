"use client";
import { useState } from "react";
import DashboardLayout from "../Components/dashboard/DashboardLayout";
import DashboardOverview from "../Components/dashboard/DashboardOverview";
import DashboardMyItems from "../Components/dashboard/DashboardMyItems";
import DashboardAddItem from "../Components/dashboard/DashboardAddItem";
import DashboardMyRentals from "../Components/dashboard/DashboardMyRentals";
import DashboardOwnerRentals from "../Components/dashboard/DashboardOwnerRentals";
import DashboardNotifications from "../Components/dashboard/DashboardNotifications";
import DashboardSettings from "../Components/dashboard/DashboardSettings";
import ConversationsList from "./ConversationsList";
import type { PageName } from "../types";
import { useAuth } from "../contexts/AuthContext";
import { Navigate, useNavigate, useParams } from "react-router-dom";

interface DashboardPageProps {
  onNavigate: (page: PageName) => void;
  initialSection?: string;
}

export default function DashboardPage({
  onNavigate,
  initialSection = "overview",
}: DashboardPageProps) {
  const navigate = useNavigate(); // ✅ Only ONE declaration
  const params = useParams();
  
  // Use URL param as source of truth, fallback to initialSection
  const activeSection = params["*"] || initialSection;
  
  const handleSectionChange = (section: string) => {
    navigate(`/dashboard/${section}`); // ✅ Fixed syntax - use parentheses, not backticks
  };

  const handleLogout = () => {
    onNavigate("home");
  };

  const handleAddItem = () => {
    navigate("/dashboard/add-item"); // ✅ Use navigate instead of setActiveSection
  };

  const handleEditItem = (itemId: number) => {
    console.log("[v0] Navigating to edit item:", itemId);
    navigate("/dashboard/add-item"); // ✅ Use navigate instead of setActiveSection
  };

  const handleNavigateProfile = () => {
    navigate("/profileowner");
  };

  const renderContent = () => {
    switch (activeSection) {
      case "overview":
        return <DashboardOverview />;
      case "my-items":
        return (
          <DashboardMyItems
            onAddItem={handleAddItem}
            onEditItem={handleEditItem}
          />
        );
      case "add-item":
        return (
          <DashboardAddItem onSuccess={() => navigate("/dashboard/my-items")} /> // ✅ Use navigate
        );
      case "my-rentals":
        return <DashboardMyRentals />;
      case "rental-requests":
        return <DashboardOwnerRentals />;
      case "messages": // ✅ Add this case for conversations
        return <ConversationsList />;
      case "notifications":
        return <DashboardNotifications />;
      case "settings":
        return <DashboardSettings />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <DashboardLayout
      activeSection={activeSection}
      onSectionChange={handleSectionChange}
      onLogout={handleLogout}
      onNavigateHome={() => onNavigate("home")}
      onNavigateProfile={handleNavigateProfile}
    >
      {renderContent()}
    </DashboardLayout>
  );
}