"use client";


import Header from "../components/Header";
import Footer from "../components/Footer";
import ProductCard from "../components/ui/ProductCard";
import FilterSidebar from "../Components/ui/FilterSidebar";
import { allItems, categories } from "../data/items";
import type { Item, SortOption, MarketplaceFilters } from "../types";
import { Search, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState, useMemo } from "react";
import api from "../services/api";

interface MarketplacePageProps {
  onNavigate: (page: string) => void;
  onItemSelect: (item: Item) => void;
}


const defaultFilters: MarketplaceFilters = {
  category: "all",
  minPrice: 0,
  maxPrice: 200,
  location: "",
  minRating: null,
  startDate: "",
  endDate: "",
};

export default function MarketplacePage({ onNavigate, onItemSelect }: MarketplacePageProps) {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<SortOption>("relevant");
  const [filters, setFilters] = useState<MarketplaceFilters>(defaultFilters);
  const [items, setItems] = useState<Item[]>([]);
const [loading, setLoading] = useState(true);

const navigate = useNavigate();
  const handleFilterChange = (newFilters: Partial<MarketplaceFilters>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const filteredItems = useMemo(() => {
    let filtered = [...items];

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (item) =>
          item.title.toLowerCase().includes(query) ||
          item.location.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query) ||
          item.description?.toLowerCase().includes(query),
      );
    }

    // Filter by category
    if (filters.category !== "all") {
      filtered = filtered.filter((item) => item.category === filters.category);
    }

    // Filter by price range
    filtered = filtered.filter((item) => item.price >= filters.minPrice && item.price <= filters.maxPrice);

    // Filter by location
    if (filters.location.trim()) {
      const loc = filters.location.toLowerCase();
      filtered = filtered.filter((item) => item.location.toLowerCase().includes(loc));
    }

    // Filter by minimum rating
    if (filters.minRating !== null) {
      filtered = filtered.filter((item) => item.rating >= filters.minRating!);
    }

    // Sort items
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        filtered.sort((a, b) => b.id - a.id);
        break;
      default:
        // relevant - keep original order
        break;
    }

    return filtered;
  }, [items, searchQuery, filters, sortBy]);

const handleItemClick = (item: Item) => {
  navigate(`/item/${item.id}`); // Navigate to item details page
};



  const handleFavorite = (item: Item) => {
    console.log("Favorited:", item.title);
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await api.getProducts(); // GET /api/products
  
        if (response.success) {
          const normalizedItems: Item[] = response.data.products.map((p: any) => {
            // Sort photos by ordering and get first image
            let imageUrl = "/placeholder.svg";
            if (p.product_photos && p.product_photos.length > 0) {
              const sortedPhotos = [...p.product_photos].sort((a: any, b: any) => (a.ordering || 0) - (b.ordering || 0));
              imageUrl = sortedPhotos[0].url || "/placeholder.svg";
            }

            return {
              id: p.product_id,
              title: p.title,
              description: p.description,
              price: p.price,
              location: p.location || "",
              category: p.category?.name || "Other",
              rating: p.owner?.average_rating || 0,
              image: imageUrl,
              owner: p.owner,
            };
          });
  
          setItems(normalizedItems);
        }
      } catch (error) {
        console.error("Failed to fetch products", error);
      } finally {
        setLoading(false);
      }
    };
  
    fetchProducts();
  }, []);
  

  return (
    <div className="min-h-screen bg-gray-100">
      <Header onNavigate={onNavigate} variant="solid" />

      <main className="max-w-[1400px] mx-auto px-6 py-12 md:py-14">
        <div className="grid grid-cols-[280px_1fr] gap-8 items-start md:grid-cols-1">
          {/* Left Sidebar */}
          <FilterSidebar categories={categories} filters={filters} onFilterChange={handleFilterChange} />

          {/* Right Content */}
          <div className="flex flex-col gap-6">
            {/* Header */}
            <div className="flex justify-between items-start md:flex-col md:gap-4">
              <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold text-gray-900 md:text-xl">All Items</h1>
                <p className="text-sm text-gray-500">{filteredItems.length} items available</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">Sort by:</span>
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="appearance-none bg-white border border-gray-300 rounded-lg py-2 px-4 pr-10 text-gray-900 text-sm cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#a303a0] focus:border-[#a303a0] min-w-[160px]"
                  >
                    <option value="relevant">Most Relevant</option>
                    <option value="newest">Newest</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                </div>
              </div>
            </div>

            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search items by title or description..."
                className="w-full bg-white border border-gray-300 rounded-xl py-3 px-4 pl-12 text-gray-900 text-base placeholder-gray-400 transition focus:outline-none focus:ring-2 focus:ring-[#a303a0] focus:border-[#a303a0] focus:shadow-[0_0_0_3px_rgba(163,3,160,0.1)]"
              />
            </div>

            {/* Items Grid */}
            {filteredItems.length > 0 ? (
              <div className="grid grid-cols-3 gap-5 md:grid-cols-2 sm:grid-cols-1">
                {filteredItems.map((item) => (
                  <ProductCard key={item.id} item={item} onSelect={handleItemClick} onFavorite={handleFavorite} />
                ))}
              </div>
            ) : (
              <div className="text-center p-20 bg-white rounded-xl">
                <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg text-gray-900 mb-2">No items found</h3>
                <p className="text-sm text-gray-500">Try adjusting your search or filter criteria</p>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}
