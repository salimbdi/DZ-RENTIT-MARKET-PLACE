"use client";

import { useState } from "react";
import Header from "./Components/Header";
import Hero from "./Components/Hero";
import Features from "./Components/Features";
import Categories from "./Components/Categories";
import RecentItems from "./Components/RecentItems";
import Reviews from "./Components/Reviews";
import TopList from "./Components/TopList";
import Footer from "./Components/Footer";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import HowItWorksPage from "./pages/HowItWorksPage";
import GuaranteePage from "./pages/GuaranteePage";
import FaqPage from "./pages/FaqPage";
import ContactPage from "./pages/ContactPage";
import MarketplacePage from "./pages/MarketplacePage";
import ItemDetailsPage from "./pages/ItemDetailsPage";
import DashboardPage from "./pages/DashboardPage";
import ProfilePage from "./pages/ProfilePage";

import type { PageName, Item } from "./types";
import { useAuth } from "./contexts/AuthContext";

function App() {
  // FIXED: must be inside the component, not outside
  const { isAuthenticated, loading } = useAuth();

  const [currentPage, setCurrentPage] = useState<PageName>("home");
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);

  const handleNavigate = (page: PageName) => {
    setCurrentPage(page);
    if (page !== "item-details") {
      setSelectedItem(null);
    }
  };

  const handleItemSelect = (item: Item) => {
    setSelectedItem(item);
    setCurrentPage("item-details");
  };

  const handleBackToMarketplace = () => {
    setCurrentPage("marketplace");
    setSelectedItem(null);
  };

  // 🔥 NEW: Reusable function to protect any button or navigation
  const protect = (callback: () => void) => {
    if (isAuthenticated) {
      callback();
    } else {
      setCurrentPage("login");
    }
  };

  // 🔥 NEW: Protect Profile / Signup button
  const handleProfileButton = () => {
    protect(() => setCurrentPage("dashboard"));
  };

  if (currentPage === "login") {
    return <LoginPage onNavigate={handleNavigate} />;
  }

  if (currentPage === "signup") {
    return <SignupPage onNavigate={handleNavigate} />;
  }

  if (currentPage === "how-it-works") {
    return <HowItWorksPage onNavigate={handleNavigate} />;
  }

  if (currentPage === "guarantee") {
    return <GuaranteePage onNavigate={handleNavigate} />;
  }

  if (currentPage === "faq") {
    return <FaqPage onNavigate={handleNavigate} />;
  }

  if (currentPage === "contact") {
    return <ContactPage onNavigate={handleNavigate} />;
  }

  if (currentPage === "marketplace") {
    return (
      <MarketplacePage
        onNavigate={handleNavigate}
        onItemSelect={handleItemSelect}
      />
    );
  }

  if (currentPage === "item-details" && selectedItem) {
    return (
      <ItemDetailsPage
        item={selectedItem}
        onNavigate={handleNavigate}
        onBack={handleBackToMarketplace}
        onSelectItem={handleItemSelect}
      />
    );
  }

  // Protect dashboard navigation
  if (loading) return <div>Loading...</div>;

  if ((currentPage === "dashboard" || currentPage.startsWith("dashboard-")) && !isAuthenticated) {
    return <LoginPage onNavigate={handleNavigate} />;
  }

  if (currentPage === "dashboard" || currentPage.startsWith("dashboard-")) {
    const dashboardSection = currentPage.replace("dashboard-", "");
    return (
      <DashboardPage
        onNavigate={handleNavigate}
        initialSection={
          dashboardSection === "dashboard" ? "overview" : dashboardSection
        }
      />
    );
  }

  // Home Page Rendering
  return (
    <div style={{ minHeight: "100vh", background: "white" }}>
      {/* 🔥 NEW: Pass profile button protection to Header */}
      <Header
        onNavigate={handleNavigate}
        onProfileClick={handleProfileButton}
      />

      <Hero />
      <Categories />
      <RecentItems onItemSelect={handleItemSelect} />
      <Reviews />
      <TopList />
      <Features />

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
