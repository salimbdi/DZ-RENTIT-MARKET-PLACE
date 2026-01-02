import { useState } from "react";
import type { PageName, Item } from "../types";
import { useAuth } from "../contexts/AuthContext";

import HomePage from "../pages/HomePage";
import LoginPage from "../pages/LoginPage";
import SignupPage from "../pages/SignupPage";
import HowItWorksPage from "../pages/HowItWorksPage";
import GuaranteePage from "../pages/GuaranteePage";
import FaqPage from "../pages/FaqPage";
import ContactPage from "../pages/ContactPage";
import MarketplacePage from "../pages/MarketplacePage";
import ItemDetailsPage from "../pages/ItemDetailsPage";
import DashboardPage from "../pages/DashboardPage";

export default function AppController() {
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

  const protect = (callback: () => void) => {
    if (isAuthenticated) callback();
    else setCurrentPage("login");
  };

  const handleProfileButton = () => {
    protect(() => setCurrentPage("dashboard"));
  };

  if (currentPage === "login") return <LoginPage onNavigate={handleNavigate} />;
  if (currentPage === "signup") return <SignupPage onNavigate={handleNavigate} />;
  if (currentPage === "how-it-works")
    return <HowItWorksPage onNavigate={handleNavigate} />;
  if (currentPage === "guarantee")
    return <GuaranteePage onNavigate={handleNavigate} />;
  if (currentPage === "faq") return <FaqPage onNavigate={handleNavigate} />;
  if (currentPage === "contact")
    return <ContactPage onNavigate={handleNavigate} />;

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

  if (loading) return <div>Loading...</div>;

  if (
    (currentPage === "dashboard" ||
      currentPage.startsWith("dashboard-")) &&
    !isAuthenticated
  ) {
    return <LoginPage onNavigate={handleNavigate} />;
  }

  if (currentPage === "dashboard" || currentPage.startsWith("dashboard-")) {
    const section = currentPage.replace("dashboard-", "");
    return (
      <DashboardPage
        onNavigate={handleNavigate}
        initialSection={section === "dashboard" ? "overview" : section}
      />
    );
  }

  return (
    <HomePage
      onNavigate={handleNavigate}
      onItemSelect={handleItemSelect}
      onProfileClick={handleProfileButton}
    />
  );
}
