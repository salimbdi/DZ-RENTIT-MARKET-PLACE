import React, { useEffect, useRef } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';

interface QRScannerProps {
  onScanSuccess: (data: any) => void;
  onScanError?: (error: string) => void;
}

const QRScanner: React.FC<QRScannerProps> = ({ onScanSuccess, onScanError }) => {
  const scannerRef = useRef<Html5QrcodeScanner | null>(null);
  const containerId = 'qr-reader';

  useEffect(() => {
    const scanner = new Html5QrcodeScanner(
      containerId,
      {
        qrbox: {
          width: 250,
          height: 250,
        },
        fps: 5,
      },
      false // verbose mode
    );

    scanner.render(
      (decodedText) => {
        try {
          const qrData = JSON.parse(decodedText);
          onScanSuccess(qrData);
        } catch (error) {
          const errorMsg = 'QR Code غير صالح';
          if (onScanError) {
            onScanError(errorMsg);
          } else {
            console.error(errorMsg, error);
          }
        }
      },
      (error) => {
        // Ignore scanning errors (user might be moving camera)
        if (onScanError && error && error.includes && error.includes('NotFoundException')) {
          // Only show error for actual problems
        }
      }
    );

    scannerRef.current = scanner;

    return () => {
      if (scannerRef.current) {
        scannerRef.current.clear();
      }
    };
  }, [onScanSuccess, onScanError]);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '20px',
      backgroundColor: '#fff',
      borderRadius: '8px'
    }}>
      <h3 style={{ marginBottom: '20px', color: '#333' }}>مسح QR Code</h3>
      <div id={containerId} style={{ width: '100%' }}></div>
    </div>
  );
};

export default QRScanner;
