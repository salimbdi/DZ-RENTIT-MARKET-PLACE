import { X } from "lucide-react";

interface QRCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  qrCodeData: string;
  title?: string;
  message?: string;
}

export default function QRCodeModal({
  isOpen,
  onClose,
  qrCodeData,
  title = "QR Code Generated Successfully",
  message = "QR Code generated successfully! Show this code to the renter when they return the item."
}: QRCodeModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">{title}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition"
          >
            <X size={24} />
          </button>
        </div>

        {/* Message */}
        <p className="text-sm text-gray-600 mb-6">{message}</p>

        {/* QR Code */}
        <div className="flex justify-center mb-6">
          <div className="bg-white p-4 rounded-lg border-2 border-gray-200">
            <img
              src={qrCodeData}
              alt="QR Code"
              className="w-64 h-64"
            />
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
          <p className="text-sm text-blue-800 font-medium mb-2">Instructions:</p>
          <ul className="text-xs text-blue-700 space-y-1 list-disc list-inside">
            <li>Keep this QR Code safe - only you have access to it</li>
            <li>When the renter returns the item, show them this QR Code</li>
            <li>The renter will scan it using their app to confirm the return</li>
            <li>You can view this QR Code anytime in your ongoing rentals</li>
          </ul>
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-purple-700 transition"
        >
          Got it
        </button>
      </div>
    </div>
  );
}

