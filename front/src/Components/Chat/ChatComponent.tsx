import React, { useState, useEffect, useRef } from 'react';
import io, { Socket } from 'socket.io-client';
import styles from './ChatComponent.module.css';

interface Message {
  id: string;
  content: string;
  senderId: string;
  createdAt: string;
  sender?: {
    id: string;
    firstName: string;
    lastName: string;
    profilePicture?: string;
  };
}

interface ChatComponentProps {
  conversationId: string;
  currentUser: {
    id: string;
    firstName: string;
    lastName: string;
  };
  token: string;
  apiBaseUrl?: string;
}

const ChatComponent: React.FC<ChatComponentProps> = ({ 
  conversationId, 
  currentUser,
  token,
  apiBaseUrl = 'http://localhost:5000'
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [socket, setSocket] = useState<Socket | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize socket connection
    const newSocket = io(apiBaseUrl, {
      auth: { token }
    });

    newSocket.on('connect', () => {
      console.log('✅ Connected to chat server, Socket ID:', newSocket.id);
      newSocket.emit('join_conversation', conversationId);
      console.log('📤 Joined conversation:', conversationId);
    });

    newSocket.on('connect_error', (error) => {
      console.error('❌ Socket connection error:', error);
    });

    newSocket.on('receive_message', (data: { success: boolean; data: Message }) => {
      console.log('📨 Received message:', data);
      if (data.success && data.data) {
        setMessages(prev => {
          // Check if message already exists to avoid duplicates
          const exists = prev.some(msg => msg.id === data.data.id);
          if (exists) {
            console.log('⚠️ Message already exists, skipping');
            return prev;
          }
          return [...prev, data.data];
        });
      }
    });

    newSocket.on('error', (error: { message: string }) => {
      console.error('❌ Socket error:', error);
      alert('خطأ في الاتصال: ' + error.message);
    });

    setSocket(newSocket);

    // Load existing messages
    fetch(`${apiBaseUrl}/api/chat/conversations/${conversationId}/messages`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
      .then(res => res.json())
      .then(data => {
        console.log('Loaded messages:', data);
        if (data.success) {
          setMessages(data.data.messages || []);
        } else {
          console.error('Failed to load messages:', data.message);
        }
      })
      .catch(err => console.error('Error loading messages:', err));

    return () => {
      newSocket.emit('leave_conversation', conversationId);
      newSocket.disconnect();
    };
  }, [conversationId, token, apiBaseUrl]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = () => {
    if (newMessage.trim() && socket) {
      const messageContent = newMessage.trim();
      console.log('📤 Sending message:', { conversationId, content: messageContent });
      
      socket.emit('send_message', {
        conversationId,
        content: messageContent
      });
      
      setNewMessage('');
    } else if (!socket) {
      console.error('❌ Socket not connected!');
      alert('غير متصل بالخادم. يرجى إعادة تحميل الصفحة.');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className={styles.chatContainer}>
      <div className={styles.messagesContainer}>
        {messages.length === 0 ? (
          <div className={styles.emptyState}>
            No messages yet. Start the conversation!
          </div>
        ) : (
          messages.map((msg) => {
            const isOwnMessage = msg.senderId === currentUser.id;
            return (
              <div
                key={msg.id}
                className={`${styles.messageWrapper} ${isOwnMessage ? styles.own : ''}`}
              >
                <div className={`${styles.messageBubble} ${isOwnMessage ? styles.own : styles.other}`}>
                  {!isOwnMessage && msg.sender && (
                    <div className={styles.senderName}>
                      {msg.sender.firstName} {msg.sender.lastName}
                    </div>
                  )}
                  <div className={styles.messageContent}>{msg.content}</div>
                  <span className={styles.messageTime}>
                    {new Date(msg.createdAt).toLocaleTimeString([], { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </span>
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className={styles.inputContainer}>
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type your message..."
          className={styles.messageInput}
        />
        <button
          onClick={sendMessage}
          disabled={!newMessage.trim()}
          className={styles.sendButton}
        >
          <svg className={styles.sendIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatComponent;