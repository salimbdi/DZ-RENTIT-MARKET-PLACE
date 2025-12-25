"use client"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext"
import api from "../services/api"

export default function ConversationsList() {
  const navigate = useNavigate()
  const { user, isAuthenticated, loading: authLoading } = useAuth()
  const [conversations, setConversations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate("/login")
      return
    }

    if (isAuthenticated) {
      loadConversations()
    }
  }, [isAuthenticated, authLoading, navigate])

  const loadConversations = async () => {
    try {
      setLoading(true)
      setError("")
      const response = await api.getUserConversations()
      if (response.success) {
        setConversations(response.data.conversations || [])
      } else {
        setError(response.message || "Failed to load conversations")
      }
    } catch (err) {
      setError(err.message || "Failed to load conversations")
      console.error("Error loading conversations:", err)
    } finally {
      setLoading(false)
    }
  }

  const getOtherParticipant = (conversation) => {
    if (!user) return null
    if (conversation.participant1?.id === user.id) {
      return conversation.participant2
    }
    return conversation.participant1
  }

  const formatDate = (dateString) => {
    if (!dateString) return ""
    const date = new Date(dateString)
    const now = new Date()
    const diff = now - date
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)

    if (minutes < 1) return "Just now"
    if (minutes < 60) return `${minutes}m ago`
    if (hours < 24) return `${hours}h ago`
    if (days < 7) return `${days}d ago`
    return date.toLocaleDateString()
  }

  if (authLoading || loading) {
    return (
      <div className="min-h-[calc(100vh-80px)] max-w-[1200px] mx-auto p-8 bg-gray-100 flex items-center justify-center">
        <div className="text-center text-gray-600 text-lg">Loading conversations...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-[calc(100vh-80px)] max-w-[1200px] mx-auto p-8 bg-gray-100 text-center">
        <div className="text-red-600 text-lg mb-4">{error}</div>
        <button
          onClick={loadConversations}
          className="mx-auto px-6 py-3 bg-[#e0a27b] text-white rounded-lg font-semibold hover:bg-[#d4915c] transition"
        >
          Retry
        </button>
      </div>
    )
  }

  return (
    <div className="min-h-[calc(100vh-80px)] max-w-[1200px] mx-auto p-8 bg-gray-100">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-8 gap-4">
        <h1 className="text-2xl md:text-3xl font-bold text-[#1c232b]">My Conversations</h1>
        <button
          onClick={loadConversations}
          className="px-6 py-3 bg-[#e0a27b] text-white rounded-lg font-semibold transition hover:bg-[#d4915c] hover:-translate-y-0.5 hover:shadow-md"
        >
          Refresh
        </button>
      </div>

      {conversations.length === 0 ? (
        <div className="bg-white rounded-xl shadow-md p-16 text-center">
          <p className="text-xl text-[#1c232b] mb-2">No conversations yet</p>
          <p className="text-gray-500 text-base">Start a conversation from a rental listing</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {conversations.map((conversation) => {
            const otherParticipant = getOtherParticipant(conversation)
            const lastMessage = conversation.messages?.[0]
            const displayName = otherParticipant
              ? `${otherParticipant.firstName} ${otherParticipant.lastName}`
              : "Unknown User"

            return (
              <div
                key={conversation.id}
                onClick={() => navigate(`/chat/${conversation.id}`)}
                className="flex items-center gap-4 p-5 bg-white rounded-xl shadow-md cursor-pointer transition
                  hover:-translate-y-0.5 hover:shadow-lg hover:bg-gray-50"
              >
                <div
                  className="w-14 h-14 rounded-full bg-gradient-to-br from-[#e0a27b] to-[#d4915c] flex items-center justify-center
                    text-white font-bold text-lg flex-shrink-0 overflow-hidden"
                >
                  {otherParticipant?.profilePicture ? (
                    <img
                      src={otherParticipant.profilePicture}
                      alt={displayName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span>
                      {displayName
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .toUpperCase()
                        .slice(0, 2)}
                    </span>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-1">
                    <h3
                      className="text-lg font-semibold text-[#1c232b] truncate"
                      title={displayName}
                    >
                      {displayName}
                    </h3>
                    {conversation.lastMessageAt && (
                      <span className="text-gray-500 text-sm ml-4 flex-shrink-0">
                        {formatDate(conversation.lastMessageAt)}
                      </span>
                    )}
                  </div>
                  {lastMessage && (
                    <p className="text-gray-500 text-sm truncate">
                      {lastMessage.sender?.id === user.id ? "You: " : ""}
                      {lastMessage.content}
                    </p>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
