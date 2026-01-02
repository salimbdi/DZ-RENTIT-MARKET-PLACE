"use client";

import { useState, useEffect, MouseEvent } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Heart,
  MapPin,
  Star,
  Shield,
  Clock,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Repeat,
  Plus,
  Minus,
  MessageCircle,
  Loader2,
} from "lucide-react";
import type { Item, PageName } from "../types";
import { allItems } from "../data/items";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import api from "../services/api";
import { useAuth } from "../contexts/AuthContext";

interface ItemDetailsPageProps {
  item?: Item; // Added '?' to make it optional for the Router
  onNavigate: (page: PageName) => void;
  onBack: () => void;
  onSelectItem: (item: Item) => void;
}

// Mock reviews data
const mockReviews = [
  {
    id: 1,
    user: "Jordan K",
    avatar: "/user-jordan.jpg",
    rating: 5,
    badge: "Professional",
    timeAgo: "2 months ago",
    borrowed: true,
  },
  {
    id: 2,
    user: "Reuvie B",
    avatar: "/user-reuvie.jpg",
    rating: 5,
    badge: null,
    badgeIcons: ["VS", "S/S"],
    timeAgo: "3 months ago",
    borrowed: true,
  },
  {
    id: 3,
    user: "Reuvie B",
    avatar: "/user-reuvie.jpg",
    rating: 5,
    badge: "50",
    timeAgo: "3 months ago",
    borrowed: true,
  },
];

export default function ItemDetailsPage({
  item: propItem,
  onNavigate,
  onBack,
  onSelectItem,
}: ItemDetailsPageProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [sendingRequest, setSendingRequest] = useState(false);
  const [openingChat, setOpeningChat] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isMounted, setIsMounted] = useState(true); // Add mounted flag
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedMonth, setSelectedMonth] = useState(new Date());
  const [pickupDate, setPickupDate] = useState<number | null>(null);
  const [dropoffDate, setDropoffDate] = useState<number | null>(null);
  useEffect(() => {
    setIsMounted(true);
    return () => {
      setIsMounted(false); // Cleanup on unmount
    };
  }, []);

  useEffect(() => {
    if (id) {
      fetchProduct(id);
    } else if (propItem) {
      if (isMounted) {
        setProduct(propItem);
        setLoading(false);
      }
    }
  }, [id, propItem, isMounted]);

  const fetchProduct = async (productId: string) => {
    try {
      if (isMounted) {
        setLoading(true);
        setError(null);
      }
      const response = await api.getProductById(productId);
      if (isMounted) {
        if (response.success && response.data.product) {
          setProduct(response.data.product);
        } else {
          setError("Product not found");
        }
        setLoading(false);
      }
    } catch (err: any) {
      console.error("Error fetching product:", err);
      if (isMounted) {
        setError(err.message || "Failed to load product");
        setLoading(false);
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-purple-600" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 mb-4">{error || "Product not found"}</p>
          <button
            onClick={() => navigate("/marketplace")}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg"
          >
            Back to Marketplace
          </button>
        </div>
      </div>
    );
  }

  // Convert product to item format for compatibility
  const item: Item = {
    id: product?.product_id || "",
    title: product?.title || "Untitled Product",
    description: product?.description || "No description available",
    price: product?.price || 0,
    category: product?.category?.name || "Uncategorized",
    image: product?.product_photos?.[0]?.url || "/placeholder.svg",
    location: product?.location || "Algeria",
    owner: {
      name:
        `${product?.owner?.first_name || ""} ${
          product?.owner?.last_name || ""
        }`.trim() || "Unknown Owner",
      avatar: product?.owner?.profile_picture || "/placeholder.svg",
      id: product?.owner?.id,
    },
  };

  const images = product.product_photos
    ?.map((photo: any) => photo?.url)
    .filter(Boolean) || [item.image] || ["/placeholder.svg"];

  const moreItems = allItems
    .filter(
      (i) =>
        i.id !== item.id &&
        (i.owner?.name === item.owner?.name || i.category === item.category)
    )
    .slice(0, 3);

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    return { firstDay, daysInMonth };
  };

  const { firstDay, daysInMonth } = getDaysInMonth(selectedMonth);
  const monthName = selectedMonth.toLocaleString("default", {
    month: "long",
    year: "numeric",
  });

  const handlePrevMonth = () =>
    setSelectedMonth(
      new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() - 1)
    );
  const handleNextMonth = () =>
    setSelectedMonth(
      new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() + 1)
    );

  const handleDateClick = (day: number) => {
    if (!pickupDate || (pickupDate && dropoffDate)) {
      setPickupDate(day);
      setDropoffDate(null);
    } else if (day > pickupDate) {
      setDropoffDate(day);
    } else {
      setPickupDate(day);
      setDropoffDate(null);
    }
  };

  const isDateInRange = (day: number) => {
    if (!pickupDate || !dropoffDate) return false;
    return day > pickupDate && day < dropoffDate;
  };

  const handleSendRequest = async () => {
    if (!user) {
      alert("Please login to send a rental request");
      navigate("/login");
      return;
    }

    if (!pickupDate || !dropoffDate) {
      alert("Please select both pickup and dropoff dates");
      return;
    }

    if (product.owner_id === user.id) {
      alert("You cannot rent your own item");
      return;
    }

    try {
      setSendingRequest(true);
      setError(null);
      setSuccessMessage(null);

      const startDate = new Date(
        selectedMonth.getFullYear(),
        selectedMonth.getMonth(),
        pickupDate
      ).toISOString();
      const endDate = new Date(
        selectedMonth.getFullYear(),
        selectedMonth.getMonth(),
        dropoffDate
      ).toISOString();

      const response = await api.createRentalRequest({
        product_id: product.product_id,
        start_date: startDate,
        end_date: endDate,
      });

      if (response.success) {
        setSuccessMessage(
          "Rental request sent successfully! The owner will be notified."
        );
        setPickupDate(null);
        setDropoffDate(null);
        setTimeout(() => setSuccessMessage(null), 5000);
      }
    } catch (err: any) {
      setError(err.message || "Failed to send rental request");
      setTimeout(() => setError(null), 5000);
    } finally {
      setSendingRequest(false);
    }
  };

  const handleContact = async (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      alert("Please login to chat with the owner");
      navigate("/login");
      return;
    }

    if (product.owner_id === user.id) {
      alert("You cannot chat with yourself");
      return;
    }

    if (openingChat) return;

    try {
      setOpeningChat(true);
      setError(null);

      console.log("Creating conversation with owner:", product.owner_id);

      // Use the POST endpoint that works in Postman
      const response = await api.getOrCreateConversation(
        product.owner_id,
        null,
        product.product_id
      );

      console.log("Conversation creation response:", response);

      if (response.success && response.data?.conversation) {
        const conversationId = response.data.conversation.id;

        if (!conversationId) {
          throw new Error("Conversation ID not found in response");
        }

        console.log("Navigating to chat:", conversationId);

        navigate(`/chat/${conversationId}`);
      } else {
        throw new Error(response.message || "Failed to create conversation");
      }
    } catch (err: any) {
      console.error("Error opening chat:", err);
      console.error("Error details:", err.response || err.message);
      setError(err.message || "Failed to open chat");
      alert(err.message || "Failed to open chat");
      setOpeningChat(false);
    }
  };

  const keyFeatures = [
    `High quality ${item.category} equipment`,
    "Well maintained and regularly serviced",
    "Includes all necessary accessories",
    "Available for pickup or delivery",
    "Flexible rental periods",
    "Insurance coverage available",
  ];

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      <Header
        onNavigate={(page) => onNavigate(page as PageName)}
        variant="solid"
      />

      <main className="max-w-[900px] mx-auto px-5 pt-[120px] pb-[60px]">
        <button
          className="flex items-center gap-2 text-[#a303a0] text-[15px] font-medium mb-6 py-2 transition-opacity hover:opacity-70"
          onClick={onBack}
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to listings</span>
        </button>

        <section className="mb-6 bg-white rounded-2xl p-4 shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
          <div className="relative rounded-xl overflow-hidden bg-gray-100">
            <img
              src={images[currentImageIndex] || "/placeholder.svg"}
              alt={item.title}
              className="w-full aspect-video object-cover block"
            />
            {images.length > 1 && (
              <>
                <button
                  className="absolute top-1/2 -translate-y-1/2 left-4 w-10 h-10 bg-white/95 rounded-full flex items-center justify-center text-gray-700 transition-all hover:bg-white hover:shadow-lg"
                  onClick={() =>
                    setCurrentImageIndex((prev) =>
                      prev === 0 ? images.length - 1 : prev - 1
                    )
                  }
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  className="absolute top-1/2 -translate-y-1/2 right-4 w-10 h-10 bg-white/95 rounded-full flex items-center justify-center text-gray-700 transition-all hover:bg-white hover:shadow-lg"
                  onClick={() =>
                    setCurrentImageIndex((prev) =>
                      prev === images.length - 1 ? 0 : prev + 1
                    )
                  }
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>
        </section>

        <h1 className="text-[26px] font-bold text-gray-900 mb-6 leading-tight">
          {item.title}
        </h1>

        <section className="grid grid-cols-1 md:grid-cols-[1fr_280px] gap-6 mb-8 p-6 bg-white rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
          <div className="flex flex-col gap-3.5">
            <div className="flex items-center gap-3">
              <img
                src={item.owner?.avatar || "/placeholder.svg"}
                className="w-12 h-12 rounded-full object-cover"
              />
              <p className="text-[15px] text-gray-600">
                Owned by{" "}
                <strong className="text-[#a303a0]">{item.owner?.name}</strong>
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-start gap-2.5 text-[13px] text-gray-500">
                <CheckCircle className="w-4 h-4 text-[#a303a0] mt-0.5" />
                <span>Identified</span>
              </div>
              <div className="flex items-start gap-2.5 text-[13px] text-gray-500">
                <MapPin className="w-4 h-4 text-[#a303a0] mt-0.5" />
                <span>{item.location}</span>
              </div>
            </div>
            <button
              className="self-start px-6 py-2.5 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-700 hover:border-[#a303a0] hover:text-[#a303a0] transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={handleContact}
              disabled={openingChat || product?.owner_id === user?.id}
            >
              {openingChat ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Opening...
                </span>
              ) : (
                <>
                  <MessageCircle className="w-4 h-4" />
                  Send message
                </>
              )}
            </button>
          </div>

          <div className="relative rounded-xl overflow-hidden h-[180px]">
            <img
              src="/map-location-algeria.jpg"
              alt="Map"
              className="w-full h-full object-cover"
            />
          </div>
        </section>

        {/* Description */}
        {product.description && (
          <section className="mb-6 p-6 bg-white rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
            <h2 className="text-[22px] font-bold text-gray-900 mb-4">
              Description
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {product.description}
            </p>
          </section>
        )}

        {/* Calendar and Rental Request */}
        <section className="mb-6 p-6 bg-white rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
          <h2 className="text-[22px] font-bold text-gray-900 mb-4">
            Select rental period
          </h2>

          {/* Calendar */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={handlePrevMonth}
                className="p-2 hover:bg-gray-100 rounded"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <h3 className="text-lg font-semibold">{monthName}</h3>
              <button
                onClick={handleNextMonth}
                className="p-2 hover:bg-gray-100 rounded"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-7 gap-2 mb-4">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                <div
                  key={day}
                  className="text-center text-sm font-medium text-gray-600 py-2"
                >
                  {day}
                </div>
              ))}
              {Array(firstDay)
                .fill(null)
                .map((_, i) => (
                  <div key={`empty-${i}`} />
                ))}
              {Array(daysInMonth)
                .fill(null)
                .map((_, i) => {
                  const day = i + 1;
                  const isSelected = day === pickupDate || day === dropoffDate;
                  const isInRange = isDateInRange(day);
                  return (
                    <button
                      key={day}
                      onClick={() => handleDateClick(day)}
                      className={`p-2 rounded text-sm transition ${
                        isSelected
                          ? "bg-purple-600 text-white"
                          : isInRange
                          ? "bg-purple-100 text-purple-700"
                          : "hover:bg-gray-100 text-gray-700"
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
            </div>

            {pickupDate && dropoffDate && (
              <div className="text-sm text-gray-600 mb-4">
                Selected:{" "}
                {new Date(
                  selectedMonth.getFullYear(),
                  selectedMonth.getMonth(),
                  pickupDate
                ).toLocaleDateString()}
                {" - "}
                {new Date(
                  selectedMonth.getFullYear(),
                  selectedMonth.getMonth(),
                  dropoffDate
                ).toLocaleDateString()}
              </div>
            )}
          </div>

          {/* Messages */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {error}
            </div>
          )}
          {successMessage && (
            <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm">
              {successMessage}
            </div>
          )}

          {/* Send Request Button */}
          <button
            className="w-full bg-[#f97316] text-white rounded-full px-10 py-3.5 text-[15px] font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            onClick={handleSendRequest}
            disabled={
              sendingRequest ||
              !pickupDate ||
              !dropoffDate ||
              product?.owner_id === user?.id
            }
          >
            {sendingRequest ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Sending request...
              </>
            ) : (
              "Send a request"
            )}
          </button>

          {product?.owner_id === user?.id && (
            <p className="text-sm text-gray-500 mt-2 text-center">
              You cannot rent your own item
            </p>
          )}
        </section>
      </main>

      <Footer onNavigate={(page) => onNavigate(page as PageName)} />
    </div>
  );
}
