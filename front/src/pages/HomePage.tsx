import Header from "../components/Header";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Categories from "../components/Categories";
import RecentItems from "../components/RecentItems";
import Reviews from "../components/Reviews";
import TopList from "../components/TopList";
import Footer from "../components/Footer";
import type { Item, PageName } from "../types";
import ProfileFooter from "../components/ProfileFooter";

type Props = {
  onNavigate: (page: PageName) => void;
  onItemSelect: (item: Item) => void;
  onProfileClick: () => void;
};

export default function HomePage({
  onNavigate,
  onItemSelect,
  onProfileClick,
}: Props) {
  return (
    <div className="min-h-screen bg-background">
      <Header onNavigate={onNavigate} onProfileClick={onProfileClick} />

      <Hero />
      <Categories />
      <RecentItems onItemSelect={onItemSelect} />
      <Reviews />
      <TopList />
      <Features />

      <ProfileFooter  />
    </div>
  );
}
