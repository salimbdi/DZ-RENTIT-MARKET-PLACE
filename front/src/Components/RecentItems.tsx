"use client";

import  ProductCard  from "./ui/ProductCard";

import { allItems } from "../data/items";
import type { Item } from "../types";

interface RecentItemsProps {
  onItemSelect?: (item: Item) => void;
}

export default function RecentItems({ onItemSelect }: RecentItemsProps) {
  const recentItems = allItems.slice(0, 3);

  const handleItemClick = (item: Item) => {
    onItemSelect?.(item);
  };

  const handleFavorite = (item: Item) => {
    console.log("Favorited:", item.title);
  };

  return (
    <section className="py-16 px-5 bg-white">
      <div className="max-w-[1200px] mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 mb-10">
          Recently active items
        </h2>

        <div className="grid gap-8 grid-cols-[repeat(auto-fit,minmax(300px,1fr))]">
          {recentItems.map((item) => (
            <ProductCard
              key={item.id}
              item={item}
              onSelect={handleItemClick}
              onFavorite={handleFavorite}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
