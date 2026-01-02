import Header from "../Components/Header";
import Hero from "../Components/Hero";
import Features from "../Components/Features";
import Categories from "../Components/Categories";
import RecentItems from "../Components/RecentItems";
import Reviews from "../Components/Reviews";
import TopList from "../Components/TopList";
import Footer from "../Components/Footer";
import type { Item, PageName } from "../types";
import ProfileFooter from "../Components/ProfileFooter";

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
