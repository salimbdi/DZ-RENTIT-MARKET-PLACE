"use client"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext"
import api from "../services/api"
import styles from "./ConversationsList.module.css"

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
      <div className={styles.wrapper}>
        <div className={styles.loading}>Loading conversations...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className={styles.wrapper}>
        <div className={styles.error}>{error}</div>
        <button onClick={loadConversations} className={styles.retryBtn}>
          Retry
        </button>
      </div>
    )
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <h1 className={styles.title}>My Conversations</h1>
        <button onClick={loadConversations} className={styles.refreshBtn}>
          Refresh
        </button>
      </div>

      {conversations.length === 0 ? (
        <div className={styles.empty}>
          <p>No conversations yet</p>
          <p className={styles.emptySubtext}>Start a conversation from a rental listing</p>
        </div>
      ) : (
        <div className={styles.conversationsList}>
          {conversations.map((conversation) => {
            const otherParticipant = getOtherParticipant(conversation)
            const lastMessage = conversation.messages?.[0]
            const displayName = otherParticipant
              ? `${otherParticipant.firstName} ${otherParticipant.lastName}`
              : "Unknown User"

            return (
              <div
                key={conversation.id}
                className={styles.conversationItem}
                onClick={() => navigate(`/chat/${conversation.id}`)}
              >
                <div className={styles.avatar}>
                  {otherParticipant?.profilePicture ? (
                    <img
                      src={otherParticipant.profilePicture}
                      alt={displayName}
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
                <div className={styles.conversationInfo}>
                  <div className={styles.conversationHeader}>
                    <h3 className={styles.conversationName}>{displayName}</h3>
                    {conversation.lastMessageAt && (
                      <span className={styles.timestamp}>
                        {formatDate(conversation.lastMessageAt)}
                      </span>
                    )}
                  </div>
                  {lastMessage && (
                    <p className={styles.lastMessage}>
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

