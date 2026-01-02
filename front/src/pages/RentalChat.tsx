import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import ChatComponent from '../Components/Chat/ChatComponent';
import QRGenerator from '../Components/QR/QRGenerator';
import QRScanner from '../Components/QR/QRScanner';
import api from '../services/api';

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
        setConversation({
          id: conversationId,
          rental_id: null,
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
      <div className="min-h-[calc(100vh-80px)] p-8 max-w-[1200px] mx-auto bg-gray-100 flex items-center justify-center">
        <div className="text-center text-gray-600 text-lg">Loading conversation...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[calc(100vh-80px)] p-8 max-w-[1200px] mx-auto bg-gray-100 flex flex-col items-center justify-center">
        <div className="text-center text-red-600 p-12 text-lg">{error}</div>
        <button
          onClick={loadConversation}
          className="block mt-4 px-6 py-3 bg-yellow-500 text-white rounded-lg font-semibold cursor-pointer hover:bg-yellow-600 transition"
        >
          Retry
        </button>
      </div>
    );
  }

  if (!conversation || !user) {
    return (
      <div className="min-h-[calc(100vh-80px)] p-8 max-w-[1200px] mx-auto bg-gray-100 flex items-center justify-center">
        <div className="text-center text-red-600 text-lg">Conversation not found</div>
      </div>
    );
  }

  const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
  const token = api.getToken();

  return (
    <div className="min-h-[calc(100vh-80px)] p-8 max-w-[1200px] mx-auto bg-gray-100">
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => navigate('/conversations')}
          className="px-4 py-2 bg-gray-600 text-white rounded-lg font-medium hover:bg-gray-700 transition"
        >
          ← Back to Conversations
        </button>
        <h1 className="text-2xl font-extrabold text-gray-900 m-0">Rental Chat</h1>
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden mb-6">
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

      <div className="flex gap-4 justify-center flex-wrap">
        <button
          onClick={generateQRCode}
          disabled={qrLoading || !conversation.rental_id}
          className={`px-6 py-3 rounded-lg font-semibold text-white text-sm transition 
            ${qrLoading || !conversation.rental_id ? 'opacity-60 cursor-not-allowed bg-blue-400' : 'bg-blue-600 hover:bg-blue-700 shadow-lg hover:translate-y-[-2px]'}`}
        >
          {qrLoading ? 'Generating...' : 'Generate QR Code'}
        </button>

        <button
          onClick={() => setShowQRScanner(true)}
          disabled={qrLoading}
          className={`px-6 py-3 rounded-lg font-semibold text-white text-sm transition
            ${qrLoading ? 'opacity-60 cursor-not-allowed bg-green-400' : 'bg-green-600 hover:bg-green-700 shadow-lg hover:translate-y-[-2px]'}`}
        >
          Scan QR Code
        </button>
      </div>

      {showQRGenerator && qrData && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[1000]">
          <div className="bg-white p-8 rounded-xl shadow-2xl max-w-[90%] max-h-[90vh] overflow-auto">
            <QRGenerator qrData={qrData} />
            <button
              onClick={() => setShowQRGenerator(false)}
              className="mt-6 w-full py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {showQRScanner && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[1000]">
          <div className="bg-white p-8 rounded-xl shadow-2xl max-w-[90%] max-h-[90vh] overflow-auto">
            <QRScanner
              onScanSuccess={handleScanSuccess}
              onScanError={handleScanError}
            />
            <button
              onClick={() => setShowQRScanner(false)}
              className="mt-6 w-full py-3 bg-gray-600 text-white rounded-lg font-semibold hover:bg-gray-700 transition"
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
