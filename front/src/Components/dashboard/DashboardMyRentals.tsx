"use client"
import { useState, useEffect } from "react";
import { Check, X, Clock, Calendar, QrCode, Package } from "lucide-react";
import api from "../../services/api";
import { useAuth } from "../../contexts/AuthContext";
import QRScanner from "../QRScanner";

export default function DashboardMyRentals() {
  const { user } = useAuth();
  const [rentals, setRentals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [scannerOpen, setScannerOpen] = useState(false);
  const [selectedRentalId, setSelectedRentalId] = useState<string | null>(null);
  const [returning, setReturning] = useState(false);

  useEffect(() => {
    loadRentals();
  }, []);

  const loadRentals = async () => {
    try {
      setLoading(true);
      const response = await api.getRenterRentals();
      
      if (response.success) {
        setRentals(response.data.rentals || []);
      }
    } catch (error) {
      console.error('Error loading rentals:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleReturnItem = (rentalId: string) => {
    setSelectedRentalId(rentalId);
    setScannerOpen(true);
  };

  const handleScanSuccess = async (decodedText: string) => {
    if (!selectedRentalId) return;

    setScannerOpen(false);
    setReturning(true);

    try {
      // The decoded text is the JWT token from the QR code
      const response = await api.returnViaQR(selectedRentalId, decodedText);
      
      if (response.success) {
        alert('Return confirmed! Thank you for returning the item.');
        loadRentals(); // Reload rentals to update status
      } else {
        alert(response.message || 'Failed to return item. Please try again.');
      }
    } catch (error: any) {
      console.error('Error returning item:', error);
      alert(error.message || 'Failed to return item. Please try again.');
    } finally {
      setReturning(false);
      setSelectedRentalId(null);
    }
  };

  const getStatusBadge = (status: string) => {
    const statusMap: Record<string, { bg: string; text: string; icon: any }> = {
      PENDING: { bg: "bg-yellow-100", text: "text-yellow-600", icon: Clock },
      ACTIVE: { bg: "bg-green-100", text: "text-green-600", icon: Check },
      COMPLETED: { bg: "bg-blue-100", text: "text-blue-600", icon: Check },
      CANCELLED: { bg: "bg-red-100", text: "text-red-600", icon: X },
    };

    const statusInfo = statusMap[status] || statusMap.PENDING;
    const Icon = statusInfo.icon;

    return (
      <div
        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold ${statusInfo.bg} ${statusInfo.text}`}
      >
        <Icon size={14} />
        <span>{status}</span>
      </div>
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const canReturn = (rental: any) => {
    if (rental.rental_status !== 'ACTIVE') return false;
    const endDate = new Date(rental.end_date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    endDate.setHours(0, 0, 0, 0);
    return today >= endDate;
  };

  if (loading) {
    return (
      <div className="max-w-[1200px] mx-auto p-4">
        <div className="flex items-center justify-center h-64">
          <p className="text-gray-500">Loading rentals...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1200px] mx-auto p-4">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Rentals</h1>
        <p className="text-gray-500 text-base">Manage your rental requests and bookings</p>
      </div>

      {/* Rentals List */}
      {rentals.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <Package size={48} className="mx-auto text-gray-400 mb-4" />
          <p className="text-gray-500">You don't have any rentals yet.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-5">
          {rentals.map((rental) => {
            const product = rental.product || {};
            const owner = rental.owner || {};
            const productImage = product.product_photos?.[0]?.photo_url || product.images?.[0] || "/placeholder.svg";
            
            return (
              <div
                key={rental.id}
                className="bg-white rounded-xl border border-gray-200 p-6 grid grid-cols-1 lg:grid-cols-[2fr_2fr_1fr] gap-6 items-center"
              >
                {/* Item Info */}
                <div className="flex gap-4 items-center">
                  <img
                    src={productImage}
                    alt={product.title || "Product"}
                    className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="flex-1">
                    <h3 className="text-base font-semibold text-gray-900 mb-2">
                      {product.title || "Product"}
                    </h3>
                    <div className="flex items-center gap-2">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-900 to-purple-700 flex items-center justify-center text-white font-semibold text-xs flex-shrink-0">
                        {owner.first_name?.[0] || "O"}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {owner.first_name} {owner.last_name}
                        </p>
                        <p className="text-xs text-gray-500">Owner</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Rental Details */}
                <div className="flex flex-col gap-4">
                  <div className="flex gap-2 items-start">
                    <Calendar size={16} className="text-gray-400 mt-[2px] flex-shrink-0" />
                    <div>
                      <p className="text-xs text-gray-400 mb-0.5">Rental Period</p>
                      <p className="text-sm font-medium text-gray-900">
                        {formatDate(rental.start_date)} → {formatDate(rental.end_date)}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2 items-start">
                    <Clock size={16} className="text-gray-400 mt-[2px] flex-shrink-0" />
                    <div>
                      <p className="text-xs text-gray-400 mb-0.5">Requested</p>
                      <p className="text-sm font-medium text-gray-900">
                        {formatDate(rental.created_at)}
                      </p>
                    </div>
                  </div>

                  {rental.return_time && (
                    <div className="flex gap-2 items-start">
                      <Check size={16} className="text-green-500 mt-[2px] flex-shrink-0" />
                      <div>
                        <p className="text-xs text-gray-400 mb-0.5">Returned</p>
                        <p className="text-sm font-medium text-green-600">
                          {formatDate(rental.return_time)}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Status Section */}
                <div className="flex flex-col gap-3 items-end lg:items-end">
                  {getStatusBadge(rental.rental_status)}

                  {canReturn(rental) && (
                    <button
                      onClick={() => handleReturnItem(rental.id)}
                      disabled={returning}
                      className="flex items-center justify-center gap-2 bg-purple-600 text-white py-2 px-5 rounded-md text-sm font-semibold hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed w-full lg:w-auto"
                    >
                      <QrCode size={16} />
                      {returning ? "Processing..." : "Return Item"}
                    </button>
                  )}

                  {rental.rental_status === 'ACTIVE' && !canReturn(rental) && (
                    <p className="text-xs text-gray-500 text-right">
                      Return available after {formatDate(rental.end_date)}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* QR Scanner Modal */}
      {scannerOpen && selectedRentalId && (
        <QRScanner
          isOpen={scannerOpen}
          onClose={() => {
            setScannerOpen(false);
            setSelectedRentalId(null);
          }}
          onScanSuccess={handleScanSuccess}
          rentalId={selectedRentalId}
        />
      )}
    </div>
  );
}
