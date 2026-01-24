"use client"

import { AuthenticatedHeader } from "@/components/authenticated-header"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Search, Send, MoreVertical, Phone, Info, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { useState, Suspense, useEffect, useRef } from "react"
import { messageAPI } from "@/lib/api"
import { useAuth } from "@/context/AuthContext"
import { toast } from "sonner"

function ChatContent() {
  const { user } = useAuth();
  const [conversations, setConversations] = useState<any[]>([]);
  const [activeChat, setActiveChat] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const fetchConversations = async () => {
    try {
      const response = await messageAPI.getConversations();
      setConversations(response.data);
      if (response.data.length > 0 && !activeChat) {
        // Automatically select first conversation if none selected
        // setActiveChat(response.data[0]); 
      }
    } catch (error) {
      console.error('Error fetching conversations:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchMessages = async (reservationId: string) => {
    setMessagesLoading(true);
    try {
      const response = await messageAPI.getMessages(reservationId);
      setMessages(response.data);
    } catch (error) {
      console.error('Error fetching messages:', error);
    } finally {
      setMessagesLoading(false);
    }
  };

  useEffect(() => {
    fetchConversations();
  }, []);

  useEffect(() => {
    if (activeChat) {
      fetchMessages(activeChat.reservationId);
    }
  }, [activeChat]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeChat) return;

    const receiverId = activeChat.senderId === user?.id ? activeChat.receiverId : activeChat.senderId;

    try {
      const response = await messageAPI.sendMessage({
        reservationId: activeChat.reservationId,
        receiverId,
        content: newMessage
      });
      setMessages([...messages, response.data]);
      setNewMessage("");
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error('Failed to send message');
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <main className="flex-1 flex overflow-hidden bg-background">
      {/* Contacts List */}
      <div className="w-full md:w-80 border-r flex flex-col shrink-0">
        <div className="p-4 border-b space-y-4">
          <h2 className="text-xl font-bold">Messages</h2>
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search messages..." className="pl-9 h-11 bg-muted/50 border-none" />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {conversations.map((conv) => {
            const otherUser = conv.senderId === user?.id ? conv.receiver : conv.sender;
            const isActive = activeChat?.reservationId === conv.reservationId;
            
            return (
              <button
                key={conv.id}
                onClick={() => setActiveChat(conv)}
                className={cn(
                  "w-full p-4 flex gap-3 hover:bg-muted/50 transition-colors border-b last:border-0 text-left",
                  isActive && "bg-primary/5 border-l-4 border-l-primary",
                )}
              >
                <div className="relative">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback>{otherUser?.firstName?.[0]}{otherUser?.lastName?.[0]}</AvatarFallback>
                  </Avatar>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-1">
                    <p className="font-bold truncate">{otherUser?.firstName} {otherUser?.lastName}</p>
                    <p className="text-[10px] text-muted-foreground whitespace-nowrap">
                        {new Date(conv.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                  <p className="text-xs text-muted-foreground truncate font-medium">
                    Item: {conv.reservation?.item?.title}
                  </p>
                  <p className="text-xs truncate text-muted-foreground mt-0.5">
                    {conv.content}
                  </p>
                </div>
              </button>
            )
          })}
          {conversations.length === 0 && (
            <p className="text-center text-muted-foreground py-8 text-sm">No messages yet</p>
          )}
        </div>
      </div>

      {/* Chat Window */}
      <div className="hidden md:flex flex-1 flex-col overflow-hidden bg-muted/5">
        {activeChat ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b flex items-center justify-between bg-background">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarFallback>
                    {(activeChat.senderId === user?.id ? activeChat.receiver : activeChat.sender)?.firstName?.[0]}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-bold leading-tight">
                    {(activeChat.senderId === user?.id ? activeChat.receiver : activeChat.sender)?.firstName} {(activeChat.senderId === user?.id ? activeChat.receiver : activeChat.sender)?.lastName}
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    Regarding "{activeChat.reservation?.item?.title}"
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon">
                  <Phone className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Info className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {messagesLoading ? (
                <div className="flex justify-center py-4">
                  <Loader2 className="h-6 w-6 animate-spin text-primary" />
                </div>
              ) : (
                messages.map((msg, i) => {
                  const isMe = msg.senderId === user?.id;
                  return (
                    <div key={msg.id} className={cn("flex items-start gap-3 max-w-[80%]", isMe && "ml-auto flex-row-reverse")}>
                      <Avatar className="h-8 w-8 mt-1">
                        <AvatarFallback>{isMe ? 'Me' : msg.sender?.firstName?.[0]}</AvatarFallback>
                      </Avatar>
                      <div className={cn("space-y-1", isMe && "items-end flex flex-col")}>
                        <div className={cn(
                          "p-4 rounded-2xl shadow-sm border",
                          isMe ? "bg-primary text-primary-foreground rounded-tr-none" : "bg-white rounded-tl-none"
                        )}>
                          <p className="text-sm">{msg.content}</p>
                        </div>
                        <p className="text-[10px] text-muted-foreground ml-1">
                          {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                  )
                })
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-background border-t">
              <form className="flex gap-2" onSubmit={handleSendMessage}>
                <div className="flex-1 relative">
                  <Input 
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Write a message..." 
                    className="h-12 pr-12 rounded-xl bg-muted/50 border-none" 
                  />
                  <Button type="submit" size="icon" variant="ghost" className="absolute right-1 top-1 h-10 w-10 text-primary">
                    <Send className="h-5 w-5" />
                  </Button>
                </div>
              </form>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground">
            <div className="h-20 w-20 rounded-full bg-muted flex items-center justify-center mb-4">
               <Send className="h-10 w-10" />
            </div>
            <p>Select a conversation to start chatting</p>
          </div>
        )}
      </div>
    </main>
  )
}

export default function ChatPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <AuthenticatedHeader />
      <div className="flex flex-1 overflow-hidden">
        <DashboardSidebar />
        <Suspense fallback={null}>
          <ChatContent />
        </Suspense>
      </div>
    </div>
  )
}
