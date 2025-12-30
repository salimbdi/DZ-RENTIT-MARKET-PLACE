"use client"

import React, { useState, useEffect, useRef } from "react"
import io, { Socket } from "socket.io-client"

interface Message {
  id: string
  content: string
  senderId: string
  createdAt: string
  sender?: {
    id: string
    firstName: string
    lastName: string
    profilePicture?: string
  }
}

interface ChatComponentProps {
  conversationId: string
  currentUser: {
    id: string
    firstName: string
    lastName: string
  }
  token: string
  apiBaseUrl?: string
}

const ChatComponent: React.FC<ChatComponentProps> = ({
  conversationId,
  currentUser,
  token,
  apiBaseUrl = "http://localhost:5000",
}) => {
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState("")
  const [socket, setSocket] = useState<Socket | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const isMountedRef = useRef(true) // Add ref to track mount status

  useEffect(() => {
    isMountedRef.current = true;
    
    // Initialize socket connection
    const newSocket = io(apiBaseUrl, {
      auth: { token },
    })

    newSocket.on("connect", () => {
      if (isMountedRef.current) {
        console.log("✅ Connected to chat server, Socket ID:", newSocket.id)
       newSocket.emit("join_conversation", conversationId)
        console.log("📤 Joined conversation:", conversationId)
      }
    })

    newSocket.on("connect_error", (error) => {
      if (isMountedRef.current) {
        console.error("❌ Socket connection error:", error)
      }
    })

    newSocket.on(
      "receive_message",
      (data: { success: boolean; data: Message }) => {
        if (!isMountedRef.current) return;
        
        console.log("📨 Received message:", data)
        if (data.success && data.data) {
          setMessages((prev) => {
            // Avoid duplicates
            if (prev.some((msg) => msg.id === data.data.id)) {
              console.log("⚠️ Message already exists, skipping")
              return prev
            }
            return [...prev, data.data]
          })
        }
      }
    )

    newSocket.on("error", (error: { message: string }) => {
      if (isMountedRef.current) {
        console.error("❌ Socket error:", error)
        alert("خطأ في الاتصال: " + error.message)
      }
    })

    setSocket(newSocket)

    // Load existing messages
    const abortController = new AbortController(); // Add abort controller
    
    fetch(`${apiBaseUrl}/api/chat/conversations/${conversationId}/messages`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      signal: abortController.signal, // Add signal
    })
      .then((res) => res.json())
      .then((data) => {
        if (isMountedRef.current) {
          console.log("Loaded messages:", data)
          if (data.success) {
            setMessages(data.data.messages || [])
          } else {
            console.error("Failed to load messages:", data.message)
          }
        }
      })
      .catch((err) => {
        if (err.name !== 'AbortError' && isMountedRef.current) {
          console.error("Error loading messages:", err)
        }
      })

    return () => {
      isMountedRef.current = false; // Mark as unmounted
      abortController.abort(); // Cancel fetch
     newSocket.emit("leave_conversation", conversationId)
      newSocket.disconnect()
    }
  }, [conversationId, token, apiBaseUrl])

  useEffect(() => {
    if (isMountedRef.current && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [messages])

  const sendMessage = () => {
    if (newMessage.trim() && socket) {
      const messageContent = newMessage.trim()
      console.log("📤 Sending message:", { conversationId, content: messageContent })

      socket.emit("send_message", {
        conversationId,
        content: messageContent,
      })

      setNewMessage("")
    } else if (!socket) {
      console.error("❌ Socket not connected!")
      alert("غير متصل بالخادم. يرجى إعادة تحميل الصفحة.")
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <div className="flex flex-col h-[600px] rounded-xl overflow-hidden bg-gradient-to-tr from-gray-100 to-indigo-200 shadow-lg">
      <div
        className="flex-1 overflow-y-auto p-6 bg-gradient-to-b from-white to-gray-100
          scrollbar-thin scrollbar-thumb-gray-500 scrollbar-track-gray-200
          scrollbar-thumb-rounded scrollbar-track-rounded"
      >
        {messages.length === 0 ? (
          <div className="text-center text-gray-500 mt-24 text-lg">
            No messages yet. Start the conversation!
          </div>
        ) : (
          messages.map((msg) => {
            const isOwnMessage = msg.senderId === currentUser.id
            return (
              <div
                key={msg.id}
                className={`flex mb-3 ${
                  isOwnMessage ? "justify-end" : "justify-start"
                } animate-slideIn`}
              >
                <div
                  className={`max-w-[70%] p-3 rounded-2xl shadow-md break-words relative ${
                    isOwnMessage
                      ? "bg-gradient-to-br from-indigo-500 to-purple-700 text-white rounded-br-sm"
                      : "bg-white text-gray-900 rounded-bl-sm border border-gray-300"
                  }`}
                >
                  {!isOwnMessage && msg.sender && (
                    <div className="text-xs font-semibold opacity-90 text-gray-500 mb-1">
                      {msg.sender.firstName} {msg.sender.lastName}
                    </div>
                  )}
                  <div className="text-sm leading-relaxed mb-1">{msg.content}</div>
                  <span className="text-xs opacity-70 block">
                    {new Date(msg.createdAt).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
              </div>
            )
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="flex p-4 bg-white border-t-2 border-gray-300 gap-3 items-center">
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type your message..."
          className="flex-1 p-3 rounded-full border-2 border-gray-300 bg-gray-50 text-sm outline-none
            focus:outline-none focus:ring-4 focus:ring-indigo-300 focus:border-indigo-500 transition"
        />
        <button
          onClick={sendMessage}
          disabled={!newMessage.trim()}
          className="px-6 py-3 bg-gradient-to-br from-indigo-500 to-purple-700 text-white rounded-full
            cursor-pointer font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shadow-md hover:shadow-lg transition"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
            />
          </svg>
          Send
        </button>
      </div>
    </div>
  )
}

export default ChatComponent
