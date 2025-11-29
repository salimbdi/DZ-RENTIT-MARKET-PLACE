import React, { useState } from 'react';
import ChatComponent from '../Components/Chat/ChatComponent';
import QRGenerator from '../Components/QR/QRGenerator';
import QRScanner from '../Components/QR/QRScanner';
import axios from 'axios';

// Use environment variable or fallback to network IP from backend
// Update this IP if your backend shows a different network IP
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://10.77.201.250:5000';

interface RentalChatProps {
  conversation: {
    id: string;
    rental_id?: string;
    product_id?: string;
  };
  currentUser: {
    id: string;
    firstName: string;
    lastName: string;
  };
  token: string;
}

const RentalChat: React.FC<RentalChatProps> = ({ 
  conversation, 
  currentUser,
  token 
}) => {
  const [showQRGenerator, setShowQRGenerator] = useState(false);
  const [showQRScanner, setShowQRScanner] = useState(false);
  const [qrData, setQrData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  // Debug: Log API URL being used
  console.log('🔗 Using API Base URL:', API_BASE_URL);

  const generateQRCode = async () => {
    setLoading(true);
    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/qr/generate`,
        {
          rentalId: conversation.rental_id,
          productId: conversation.product_id
        },
        {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      );

      if (response.data.success) {
        setQrData(response.data.data.qrData);
        setShowQRGenerator(true);
      }
    } catch (error: any) {
      console.error('Error generating QR:', error);
      alert('خطأ في توليد QR Code: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  const handleScanSuccess = async (scannedData: any) => {
    setLoading(true);
    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/qr/verify`,
        {
          qrData: JSON.stringify(scannedData)
        },
        {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      );

      if (response.data.success) {
        alert('تم تسجيل الإرجاع بنجاح!');
        setShowQRScanner(false);
      }
    } catch (error: any) {
      alert('خطأ في المسح: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  const handleScanError = (error: string) => {
    console.error('Scan error:', error);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '20px', color: '#333' }}>محادثة التأجير</h1>
      
      <ChatComponent 
        conversationId={conversation.id} 
        currentUser={currentUser}
        token={token}
        apiBaseUrl={API_BASE_URL}
      />
      
      <div style={{ 
        marginTop: '20px', 
        display: 'flex', 
        gap: '10px',
        justifyContent: 'center'
      }}>
        <button
          onClick={generateQRCode}
          disabled={loading || !conversation.rental_id}
          style={{
            padding: '10px 20px',
            backgroundColor: loading ? '#ccc' : '#007bff',
            color: '#fff',
            border: 'none',
            borderRadius: '5px',
            cursor: loading ? 'not-allowed' : 'pointer',
            fontSize: '14px',
            fontWeight: 'bold'
          }}
        >
          {loading ? 'جاري التوليد...' : 'توليد QR Code'}
        </button>
        
        <button
          onClick={() => setShowQRScanner(true)}
          disabled={loading}
          style={{
            padding: '10px 20px',
            backgroundColor: loading ? '#ccc' : '#28a745',
            color: '#fff',
            border: 'none',
            borderRadius: '5px',
            cursor: loading ? 'not-allowed' : 'pointer',
            fontSize: '14px',
            fontWeight: 'bold'
          }}
        >
          مسح QR Code
        </button>
      </div>

      {showQRGenerator && qrData && (
        <div style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          backgroundColor: '#fff',
          padding: '30px',
          borderRadius: '10px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
          zIndex: 1000,
          maxWidth: '90%'
        }}>
          <QRGenerator qrData={qrData} />
          <button
            onClick={() => setShowQRGenerator(false)}
            style={{
              marginTop: '20px',
              padding: '10px 20px',
              backgroundColor: '#dc3545',
              color: '#fff',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              width: '100%'
            }}
          >
            إغلاق
          </button>
        </div>
      )}

      {showQRScanner && (
        <div style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          backgroundColor: '#fff',
          padding: '30px',
          borderRadius: '10px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
          zIndex: 1000,
          maxWidth: '90%'
        }}>
          <QRScanner 
            onScanSuccess={handleScanSuccess}
            onScanError={handleScanError}
          />
          <button
            onClick={() => setShowQRScanner(false)}
            style={{
              marginTop: '20px',
              padding: '10px 20px',
              backgroundColor: '#6c757d',
              color: '#fff',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              width: '100%'
            }}
          >
            إلغاء
          </button>
        </div>
      )}
    </div>
  );
};

export default RentalChat;