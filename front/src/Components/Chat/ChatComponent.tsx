import React, { useState, useEffect, useRef } from 'react';
import io, { Socket } from 'socket.io-client';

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
    <div className="chat-container" style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      height: '600px',
      border: '1px solid #ddd',
      borderRadius: '8px',
      overflow: 'hidden',
      backgroundColor: '#fff'
    }}>
      <div className="messages" style={{
        flex: 1,
        overflowY: 'auto',
        padding: '20px',
        backgroundColor: '#f5f5f5'
      }}>
        {messages.length === 0 ? (
          <div style={{ textAlign: 'center', color: '#999', marginTop: '50%' }}>
            لا توجد رسائل بعد. ابدأ المحادثة!
          </div>
        ) : (
          messages.map((msg) => {
            const isOwnMessage = msg.senderId === currentUser.id;
            return (
              <div
                key={msg.id}
                style={{
                  display: 'flex',
                  justifyContent: isOwnMessage ? 'flex-end' : 'flex-start',
                  marginBottom: '10px'
                }}
              >
                <div style={{
                  maxWidth: '70%',
                  padding: '10px 15px',
                  borderRadius: '18px',
                  backgroundColor: isOwnMessage ? '#007bff' : '#fff',
                  color: isOwnMessage ? '#fff' : '#000',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.1)'
                }}>
                  {!isOwnMessage && msg.sender && (
                    <div style={{ 
                      fontSize: '12px', 
                      fontWeight: 'bold',
                      marginBottom: '5px',
                      opacity: 0.8
                    }}>
                      {msg.sender.firstName} {msg.sender.lastName}
                    </div>
                  )}
                  <div>{msg.content}</div>
                  <div style={{ 
                    fontSize: '10px', 
                    marginTop: '5px',
                    opacity: 0.7
                  }}>
                    {new Date(msg.createdAt).toLocaleTimeString()}
                  </div>
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="message-input" style={{
        display: 'flex',
        padding: '15px',
        backgroundColor: '#fff',
        borderTop: '1px solid #ddd'
      }}>
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="اكتب رسالتك..."
          style={{
            flex: 1,
            padding: '10px 15px',
            border: '1px solid #ddd',
            borderRadius: '20px',
            outline: 'none',
            fontSize: '14px'
          }}
        />
        <button
          onClick={sendMessage}
          disabled={!newMessage.trim()}
          style={{
            marginLeft: '10px',
            padding: '10px 20px',
            backgroundColor: newMessage.trim() ? '#007bff' : '#ccc',
            color: '#fff',
            border: 'none',
            borderRadius: '20px',
            cursor: newMessage.trim() ? 'pointer' : 'not-allowed',
            fontSize: '14px',
            fontWeight: 'bold'
          }}
        >
          إرسال
        </button>
      </div>
    </div>
  );
};

export default ChatComponent;