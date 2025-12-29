import React from 'react';
import { QRCodeCanvas } from 'qrcode.react';

interface QRData {
  rentalId: string;
  productId?: string;
  userId: string;
  type: string;
  timestamp: string;
  uniqueCode: string;
}

interface QRGeneratorProps {
  qrData: QRData;
  size?: number;
}

const QRGenerator: React.FC<QRGeneratorProps> = ({ qrData, size = 200 }) => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '20px',
      backgroundColor: '#fff',
      borderRadius: '8px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    }}>
      <h3 style={{ marginBottom: '20px', color: '#333' }}>QR Code للإرجاع</h3>
      <QRCodeCanvas 
        value={JSON.stringify(qrData)} 
        size={size}
        level="H"
        includeMargin
      />
      <p style={{ 
        marginTop: '15px', 
        fontSize: '12px', 
        color: '#666',
        textAlign: 'center',
        maxWidth: '250px'
      }}>
        استخدم هذا الكود لتسجيل إرجاع المنتج
      </p>
    </div>
  );
};

export default QRGenerator;
