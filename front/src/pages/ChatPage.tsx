"use client";

import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useEffect } from "react";
import ChatComponent from "../Components/Chat/ChatComponent"; // Adjust path if needed
import Header from "../Components/Header";

export default function ChatPage() {
  const { conversationId } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated, loading } = useAuth();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      navigate("/login");
    }
  }, [isAuthenticated, loading, navigate]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!conversationId) {
    return <div className="min-h-screen flex items-center justify-center">Invalid conversation</div>;
  }

  if (!user) {
    return null;
  }

  const token = localStorage.getItem("token") || "";

  return (
    <div className="min-h-screen bg-gray-100">
      <Header onNavigate={() => {}} variant="solid" />
      
      <div className="max-w-[1200px] mx-auto px-4 pt-[120px] pb-8">
        <button
          onClick={() => navigate("/dashboard/messages")}
          className="mb-4 px-4 py-2 text-purple-600 hover:text-purple-800 flex items-center gap-2"
        >
          ← Back to conversations
        </button>
        
        <ChatComponent
          conversationId={conversationId}
          currentUser={{
            id: user.id,
            firstName: user.firstName || user.first_name || "",
            lastName: user.lastName || user.last_name || "",
          }}
          token={token}
          apiBaseUrl={import.meta.env.VITE_API_URL || "http://localhost:5000"}
        />
      </div>
    </div>
  );
}