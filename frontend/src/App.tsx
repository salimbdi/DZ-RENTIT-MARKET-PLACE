"use client"

import { useState } from "react"
import Header from "./components/Header"
import Hero from "./components/Hero"
import Features from "./components/Features"
import Categories from "./components/Categories"
import RecentItems from "./components/RecentItems"
import Reviews from "./components/Reviews"
import TopList from "./components/TopList"
import Footer from "./components/Footer"
import LoginPage from "./pages/LoginPage"
import SignupPage from "./pages/SignupPage"
import HowItWorksPage from "./pages/HowItWorksPage"
import GuaranteePage from "./pages/GuaranteePage"
import FaqPage from "./pages/FaqPage"
import ContactPage from "./pages/ContactPage"
import MarketplacePage from "./pages/MarketplacePage"
import ItemDetailsPage from "./pages/ItemDetailsPage"
import DashboardPage from "./pages/DashboardPage"
import ProfilePage from "./pages/ProfilePage"
import type { PageName, Item } from "./types"

function App() {
  const [currentPage, setCurrentPage] = useState<PageName>("home")
  const [selectedItem, setSelectedItem] = useState<Item | null>(null)

  const handleNavigate = (page: PageName) => {
    setCurrentPage(page)
    if (page !== "item-details") {
      setSelectedItem(null)
    }
  }

  const handleItemSelect = (item: Item) => {
    setSelectedItem(item)
    setCurrentPage("item-details")
  }

  const handleBackToMarketplace = () => {
    setCurrentPage("marketplace")
    setSelectedItem(null)
  }

  if (currentPage === "login") {
    return <LoginPage onNavigate={(page) => handleNavigate(page as PageName)} />
  }

  if (currentPage === "signup") {
    return <SignupPage onNavigate={(page) => handleNavigate(page as PageName)} />
  }

  if (currentPage === "how-it-works") {
    return <HowItWorksPage onNavigate={(page) => handleNavigate(page as PageName)} />
  }

  if (currentPage === "guarantee") {
    return <GuaranteePage onNavigate={(page) => handleNavigate(page as PageName)} />
  }

  if (currentPage === "faq") {
    return <FaqPage onNavigate={(page) => handleNavigate(page as PageName)} />
  }

  if (currentPage === "contact") {
    return <ContactPage onNavigate={(page) => handleNavigate(page as PageName)} />
  }

  if (currentPage === "marketplace") {
    return <MarketplacePage onNavigate={(page) => handleNavigate(page as PageName)} onItemSelect={handleItemSelect} />
  }

  if (currentPage === "item-details" && selectedItem) {
    return (
      <ItemDetailsPage
        item={selectedItem}
        onNavigate={handleNavigate}
        onBack={handleBackToMarketplace}
        onSelectItem={handleItemSelect}
      />
    )
  }

  if (currentPage === "profile") {
    return <ProfilePage onNavigate={handleNavigate} isOwner={true} />
  }

  if (currentPage === "dashboard" || currentPage.startsWith("dashboard-")) {
    const dashboardSection = currentPage.replace("dashboard-", "")
    return (
      <DashboardPage
        onNavigate={handleNavigate}
        initialSection={dashboardSection === "dashboard" ? "overview" : dashboardSection}
      />
    )
  }

  return (
    <div style={{ minHeight: "100vh", background: "white" }}>
      <Header onNavigate={(page) => handleNavigate(page as PageName)} />
      <Hero />
      <Categories />
      <RecentItems onItemSelect={handleItemSelect} />
      <Reviews />
      <TopList />
      <Features />
      <Footer onNavigate={(page) => handleNavigate(page as PageName)} />
    </div>
  )
}

export default App
