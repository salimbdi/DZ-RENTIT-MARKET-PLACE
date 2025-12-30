"use client"
import { useState, useEffect } from "react";
import { Check, X, Clock, Calendar, QrCode, Package, Eye } from "lucide-react";
import api from "../../services/api";
import { useAuth } from "../../contexts/AuthContext";
import QRCodeModal from "../QRCodeModal";

export default function DashboardOwnerRentals() {
  const { user } = useAuth();
  const [rentals, setRentals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [selectedQRCode, setSelectedQRCode] = useState<string>("");
  const [loadingQR, setLoadingQR] = useState<string | null>(null);

  useEffect(() => {
    loadRentals();
  }, []);

  const loadRentals = async () => {
    try {
      setLoading(true);
      const response = await api.getOwnerRentalRequests();
      
      if (response.success) {
        setRentals(response.data.rentals || []);
      }
    } catch (error) {
      console.error('Error loading rentals:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleViewQRCode = async (rentalId: string) => {
    setLoadingQR(rentalId);
    try {
      const response = await api.getRentalQRCode(rentalId);
      if (response.success && response.data.qr_code) {
        setSelectedQRCode(response.data.qr_code);
        setQrModalOpen(true);
      } else {
        alert('QR Code not found for this rental.');
      }
    } catch (error: any) {
      console.error('Error loading QR code:', error);
      alert(error.message || 'Failed to load QR Code.');
    } finally {
      setLoadingQR(null);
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

  if (loading) {
    return (
      <div className="max-w-[1200px] mx-auto p-4">
        <div className="flex items-center justify-center h-64">
          <p className="text-gray-500">Loading rental requests...</p>
        </div>
      </div>
    );
  }

  const activeRentals = rentals.filter(r => r.rental_status === 'ACTIVE');
  const pendingRentals = rentals.filter(r => r.rental_status === 'PENDING');
  const otherRentals = rentals.filter(r => !['ACTIVE', 'PENDING'].includes(r.rental_status));

  return (
    <div className="max-w-[1200px] mx-auto p-4">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Rental Requests</h1>
        <p className="text-gray-500 text-base">Manage rental requests for your items</p>
      </div>

      {/* Active Rentals with QR Codes */}
      {activeRentals.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Ongoing Rentals</h2>
          <div className="flex flex-col gap-5">
            {activeRentals.map((rental) => {
              const product = rental.product || {};
              const renter = rental.renter || {};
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
                          {renter.first_name?.[0] || "R"}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {renter.first_name} {renter.last_name}
                          </p>
                          <p className="text-xs text-gray-500">Renter</p>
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

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                      <p className="text-xs text-blue-800 font-medium mb-1">Return Instructions</p>
                      <p className="text-xs text-blue-700">
                        When the renter returns the item, show them your QR Code. They will scan it to confirm the return.
                      </p>
                    </div>
                  </div>

                  {/* Status and QR Code Section */}
                  <div className="flex flex-col gap-3 items-end lg:items-end">
                    {getStatusBadge(rental.rental_status)}

                    <button
                      onClick={() => handleViewQRCode(rental.id)}
                      disabled={loadingQR === rental.id}
                      className="flex items-center justify-center gap-2 bg-purple-600 text-white py-2 px-5 rounded-md text-sm font-semibold hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed w-full lg:w-auto"
                    >
                      {loadingQR === rental.id ? (
                        <>
                          <Clock size={16} className="animate-spin" />
                          Loading...
                        </>
                      ) : (
                        <>
                          <QrCode size={16} />
                          View QR Code
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Pending Rentals */}
      {pendingRentals.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Pending Requests</h2>
          <div className="flex flex-col gap-5">
            {pendingRentals.map((rental) => {
              const product = rental.product || {};
              const renter = rental.renter || {};
              const productImage = product.product_photos?.[0]?.photo_url || product.images?.[0] || "/placeholder.svg";
              
              return (
                <div
                  key={rental.id}
                  className="bg-white rounded-xl border border-gray-200 p-6 grid grid-cols-1 lg:grid-cols-[2fr_2fr_1fr] gap-6 items-center"
                >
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
                          {renter.first_name?.[0] || "R"}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {renter.first_name} {renter.last_name}
                          </p>
                          <p className="text-xs text-gray-500">Renter</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-4">
                    <div className="flex gap-2 items-start">
                      <Calendar size={16} className="text-gray-400 mt-[2px] flex-shrink-0" />
                      <div>
                        <p className="text-xs text-gray-400 mb-0.5">Requested Period</p>
                        <p className="text-sm font-medium text-gray-900">
                          {formatDate(rental.start_date)} → {formatDate(rental.end_date)}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 items-end lg:items-end">
                    {getStatusBadge(rental.rental_status)}
                    <p className="text-xs text-gray-500 text-right">
                      Accept or reject in Notifications
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Other Rentals (Completed, Cancelled) */}
      {otherRentals.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Rental History</h2>
          <div className="flex flex-col gap-5">
            {otherRentals.map((rental) => {
              const product = rental.product || {};
              const renter = rental.renter || {};
              const productImage = product.product_photos?.[0]?.photo_url || product.images?.[0] || "/placeholder.svg";
              
              return (
                <div
                  key={rental.id}
                  className="bg-white rounded-xl border border-gray-200 p-6 grid grid-cols-1 lg:grid-cols-[2fr_2fr_1fr] gap-6 items-center"
                >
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
                          {renter.first_name?.[0] || "R"}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {renter.first_name} {renter.last_name}
                          </p>
                          <p className="text-xs text-gray-500">Renter</p>
                        </div>
                      </div>
                    </div>
                  </div>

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

                  <div className="flex flex-col gap-3 items-end lg:items-end">
                    {getStatusBadge(rental.rental_status)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {rentals.length === 0 && (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <Package size={48} className="mx-auto text-gray-400 mb-4" />
          <p className="text-gray-500">You don't have any rental requests yet.</p>
        </div>
      )}

      {/* QR Code Modal */}
      <QRCodeModal
        isOpen={qrModalOpen}
        onClose={() => setQrModalOpen(false)}
        qrCodeData={selectedQRCode}
        title="Return QR Code"
        message="Show this QR Code to the renter when they return the item. They will scan it to confirm the return."
      />
    </div>
  );
}

