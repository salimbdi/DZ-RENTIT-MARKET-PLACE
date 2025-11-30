import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import ChatComponent from '../Components/Chat/ChatComponent';
import QRGenerator from '../Components/QR/QRGenerator';
import QRScanner from '../Components/QR/QRScanner';
import api from '../services/api';
import styles from './RentalChat.module.css';

const RentalChat: React.FC = () => {
  const { conversationId } = useParams<{ conversationId: string }>();
  const navigate = useNavigate();
  const { user, isAuthenticated, loading: authLoading } = useAuth();
  const [conversation, setConversation] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showQRGenerator, setShowQRGenerator] = useState(false);
  const [showQRScanner, setShowQRScanner] = useState(false);
  const [qrData, setQrData] = useState<any>(null);
  const [qrLoading, setQrLoading] = useState(false);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/login');
      return;
    }

    if (isAuthenticated && conversationId) {
      loadConversation();
    }
  }, [isAuthenticated, authLoading, conversationId, navigate]);

  const loadConversation = async () => {
    if (!conversationId || !user) return;

    try {
      setLoading(true);
      setError('');
      const response = await api.getMessages(conversationId);
      if (response.success) {
        // Get conversation details from the first message or fetch separately
        // For now, we'll create a conversation object from the context
        setConversation({
          id: conversationId,
          rental_id: null, // You might want to fetch this separately
          product_id: null,
        });
      } else {
        setError(response.message || 'Failed to load conversation');
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load conversation');
      console.error('Error loading conversation:', err);
    } finally {
      setLoading(false);
    }
  };

  const generateQRCode = async () => {
    if (!conversation) return;
    
    setQrLoading(true);
    try {
      const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const token = api.getToken();
      
      const response = await fetch(`${API_BASE_URL}/api/qr/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          rentalId: conversation.rental_id,
          productId: conversation.product_id
        })
      });

      const data = await response.json();
      if (data.success) {
        setQrData(data.data.qrData);
        setShowQRGenerator(true);
      } else {
        alert('خطأ في توليد QR Code: ' + (data.message || 'Unknown error'));
      }
    } catch (error: any) {
      console.error('Error generating QR:', error);
      alert('خطأ في توليد QR Code: ' + (error.message || 'Network error'));
    } finally {
      setQrLoading(false);
    }
  };

  const handleScanSuccess = async (scannedData: any) => {
    setQrLoading(true);
    try {
      const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const token = api.getToken();
      
      const response = await fetch(`${API_BASE_URL}/api/qr/verify`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          qrData: JSON.stringify(scannedData)
        })
      });

      const data = await response.json();
      if (data.success) {
        alert('تم تسجيل الإرجاع بنجاح!');
        setShowQRScanner(false);
      } else {
        alert('خطأ في المسح: ' + (data.message || 'Unknown error'));
      }
    } catch (error: any) {
      alert('خطأ في المسح: ' + (error.message || 'Network error'));
    } finally {
      setQrLoading(false);
    }
  };

  const handleScanError = (error: string) => {
    console.error('Scan error:', error);
  };

  if (authLoading || loading) {
    return (
      <div className={styles.wrapper}>
        <div className={styles.loading}>Loading conversation...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.wrapper}>
        <div className={styles.error}>{error}</div>
        <button onClick={loadConversation} className={styles.retryBtn}>
          Retry
        </button>
      </div>
    );
  }

  if (!conversation || !user) {
    return (
      <div className={styles.wrapper}>
        <div className={styles.error}>Conversation not found</div>
      </div>
    );
  }

  const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
  const token = api.getToken();

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <button onClick={() => navigate('/conversations')} className={styles.backBtn}>
          ← Back to Conversations
        </button>
        <h1 className={styles.title}>Rental Chat</h1>
      </div>
      
      <div className={styles.chatContainer}>
        <ChatComponent 
          conversationId={conversation.id} 
          currentUser={{
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName
          }}
          token={token || ''}
          apiBaseUrl={API_BASE_URL}
        />
      </div>
      
      <div className={styles.actions}>
        <button
          onClick={generateQRCode}
          disabled={qrLoading || !conversation.rental_id}
          className={styles.qrBtn}
        >
          {qrLoading ? 'Generating...' : 'Generate QR Code'}
        </button>
        
        <button
          onClick={() => setShowQRScanner(true)}
          disabled={qrLoading}
          className={styles.scanBtn}
        >
          Scan QR Code
        </button>
      </div>

      {showQRGenerator && qrData && (
        <div className={styles.modal}>
          <div className={styles.modalContent}>
            <QRGenerator qrData={qrData} />
            <button
              onClick={() => setShowQRGenerator(false)}
              className={styles.closeBtn}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {showQRScanner && (
        <div className={styles.modal}>
          <div className={styles.modalContent}>
            <QRScanner 
              onScanSuccess={handleScanSuccess}
              onScanError={handleScanError}
            />
            <button
              onClick={() => setShowQRScanner(false)}
              className={styles.cancelBtn}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default RentalChat;