import { useState, useEffect } from "react";
import {
  Bell,
  MessageSquare,
  Star,
  AlertCircle,
  CheckCircle,
  X,
  Check,
  Calendar,
  Clock,
  Loader2,
} from "lucide-react";
import api from "../../services/api";
import { useAuth } from "../../contexts/AuthContext";
import QRCodeModal from "../QRCodeModal";
type NotificationType = "rental" | "message" | "review" | "system";

export default function DashboardNotifications() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [qrCodeData, setQrCodeData] = useState<string>("");
  const [processingRental, setProcessingRental] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      setLoading(true);
      const response = await api.getNotifications();

      if (response.success && response.data.notifications) {
        const formattedNotifications = response.data.notifications.map(
          (notif: any) => ({
            id: notif.id,
            type: notif.type || "rental",
            message: notif.message,
            title: notif.title,
            time: new Date(notif.createdAt).toLocaleString(),
            read: notif.isRead,
            rental: notif.rental,
            product: notif.rental?.product,
            renter: notif.rental?.renter,
            metadata: notif.metadata,
          })
        );
        setNotifications(formattedNotifications);
      }
    } catch (error) {
      console.error("Error loading notifications:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async (rentalId: string, e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
    }
    
    setProcessingRental(rentalId);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const response = await api.acceptRentalRequest(rentalId);
      if (response.success) {
        setSuccessMessage("Rental request accepted successfully! QR code has been generated.");
        
        // Show QR Code modal if QR code is returned
        if (response.data?.qr_code) {
          setQrCodeData(response.data.qr_code);
          setQrModalOpen(true);
        }
        
        // Reload notifications to update the list
        await loadNotifications();
        
        // Clear success message after 3 seconds
        setTimeout(() => setSuccessMessage(""), 3000);
      }
    } catch (error: any) {
      setErrorMessage(error.message || "Failed to accept rental request");
      setTimeout(() => setErrorMessage(""), 5000);
    } finally {
      setProcessingRental(null);
    }
  };

  const handleReject = async (rentalId: string, e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
    }
    
    if (!confirm("Are you sure you want to reject this request?")) return;

    setProcessingRental(rentalId);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const response = await api.rejectRentalRequest(rentalId);
      if (response.success) {
        setSuccessMessage("Rental request rejected successfully");
        await loadNotifications();
        setTimeout(() => setSuccessMessage(""), 3000);
      }
    } catch (error: any) {
      setErrorMessage(error.message || "Failed to reject rental request");
      setTimeout(() => setErrorMessage(""), 5000);
    } finally {
      setProcessingRental(null);
    }
  };

  const handleMarkAsRead = async (notificationId: string) => {
    try {
      await api.markNotificationAsRead(notificationId);
      loadNotifications();
    } catch (error) {
      console.error("Error marking notification as read:", error);
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await api.markAllNotificationsAsRead();
      loadNotifications();
    } catch (error) {
      console.error("Error marking all as read:", error);
    }
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleNotificationClick = (notification: any) => {
    if (!notification.read) {
      handleMarkAsRead(notification.id);
    }
  };

  const getIcon = (type: NotificationType) => {
    switch (type) {
      case "rental":
        return Bell;
      case "message":
        return MessageSquare;
      case "review":
        return Star;
      case "system":
        return CheckCircle;
      default:
        return AlertCircle;
    }
  };

  const iconStyles: Record<NotificationType, string> = {
    rental: "bg-yellow-100 text-yellow-600",
    message: "bg-blue-100 text-blue-600",
    review: "bg-yellow-100 text-yellow-500",
    system: "bg-green-100 text-green-600",
  };

  return (
    <div className="max-w-[900px]">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Notifications
          </h1>
          <p className="text-gray-500">
            You have {unreadCount} unread notification
            {unreadCount !== 1 ? "s" : ""}
          </p>
        </div>

        <button
          onClick={handleMarkAllRead}
          className="border border-gray-200 rounded-lg px-5 py-2 text-sm font-medium text-gray-900 hover:bg-gray-50 transition w-full md:w-auto"
          disabled={unreadCount === 0}
        >
          Mark all as read
        </button>
      </div>

      {/* Success/Error Messages */}
      {successMessage && (
        <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-sm text-green-800">{successMessage}</p>
        </div>
      )}
      {errorMessage && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-800">{errorMessage}</p>
        </div>
      )}

      {/* Notifications list */}
      <div className="flex flex-col gap-3">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-6 h-6 animate-spin text-purple-600" />
            <span className="ml-2 text-gray-500">Loading notifications...</span>
          </div>
        ) : notifications.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
            <Bell className="w-12 h-12 mx-auto text-gray-400 mb-3" />
            <p className="text-gray-500">No notifications yet</p>
          </div>
        ) : (
          notifications.map((notification) => {
            const Icon = getIcon(notification.type);
            const isPendingRental = 
              notification.type === "reservation" && 
              notification.rental && 
              notification.rental.rental_status === "PENDING";
            const isProcessing = processingRental === notification.rental?.id;

            return (
              <div
                key={notification.id}
                onClick={() => handleNotificationClick(notification)}
                className={`relative flex gap-4 p-5 rounded-xl border transition ${
                  notification.read
                    ? "bg-white border-gray-200 hover:shadow-sm cursor-pointer"
                    : "bg-purple-50 border-purple-200 hover:shadow-md cursor-pointer"
                } ${isProcessing ? "opacity-75" : ""}`}
              >
                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-lg flex items-center justify-center shrink-0 ${
                    iconStyles[notification.type as NotificationType] ??
                    "bg-gray-100 text-gray-600"
                  }`}
                >
                  <Icon size={20} />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-gray-900 mb-1">
                    {notification.title || "Notification"}
                  </h3>
                  <p className="text-sm text-gray-700 leading-relaxed mb-2">
                    {notification.message}
                  </p>
                  
                  {/* Rental Request Details */}
                  {isPendingRental && notification.rental && notification.product && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-2">
                      <div className="space-y-2">
                        <div className="flex items-start gap-2">
                          <Calendar size={14} className="text-blue-600 mt-0.5 shrink-0" />
                          <div>
                            <p className="text-xs font-medium text-blue-900">Product:</p>
                            <p className="text-sm text-blue-800">{notification.product.title}</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <Bell size={14} className="text-blue-600 mt-0.5 shrink-0" />
                          <div>
                            <p className="text-xs font-medium text-blue-900">Renter:</p>
                            <p className="text-sm text-blue-800">
                              {notification.renter?.first_name} {notification.renter?.last_name}
                            </p>
                          </div>
                        </div>
                        {notification.rental.start_date && notification.rental.end_date && (
                          <div className="flex items-start gap-2">
                            <Clock size={14} className="text-blue-600 mt-0.5 shrink-0" />
                            <div>
                              <p className="text-xs font-medium text-blue-900">Rental Period:</p>
                              <p className="text-sm text-blue-800">
                                {new Date(notification.rental.start_date).toLocaleDateString()} →{" "}
                                {new Date(notification.rental.end_date).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                        )}
                        <div className="flex items-start gap-2">
                          <Clock size={14} className="text-blue-600 mt-0.5 shrink-0" />
                          <div>
                            <p className="text-xs font-medium text-blue-900">Request Date:</p>
                            <p className="text-sm text-blue-800">{notification.time}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {!isPendingRental && notification.rental && notification.product && (
                    <div className="text-xs text-gray-500 mb-1">
                      Item: {notification.product.title} • Renter:{" "}
                      {notification.renter?.first_name}{" "}
                      {notification.renter?.last_name}
                    </div>
                  )}
                  <span className="text-xs text-gray-400">
                    {notification.time}
                  </span>
                </div>

                {/* Action buttons for pending rental requests */}
                {isPendingRental && !notification.read && (
                  <div className="flex flex-col gap-2 shrink-0">
                    <button
                      onClick={(e) => handleAccept(notification.rental.id, e)}
                      disabled={isProcessing}
                      className="flex items-center justify-center gap-2 px-4 py-2 bg-green-500 text-white text-sm font-medium rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed min-w-[100px]"
                    >
                      {isProcessing ? (
                        <>
                          <Loader2 size={14} className="animate-spin" />
                          <span>Processing...</span>
                        </>
                      ) : (
                        <>
                          <Check size={14} />
                          <span>Accept</span>
                        </>
                      )}
                    </button>
                    <button
                      onClick={(e) => handleReject(notification.rental.id, e)}
                      disabled={isProcessing}
                      className="flex items-center justify-center gap-2 px-4 py-2 bg-red-500 text-white text-sm font-medium rounded-lg hover:bg-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed min-w-[100px]"
                    >
                      {isProcessing ? (
                        <>
                          <Loader2 size={14} className="animate-spin" />
                          <span>Processing...</span>
                        </>
                      ) : (
                        <>
                          <X size={14} />
                          <span>Reject</span>
                        </>
                      )}
                    </button>
                  </div>
                )}

                {/* Unread dot */}
                {!notification.read && (
                  <span className="absolute top-6 right-5 w-2.5 h-2.5 rounded-full bg-purple-600" />
                )}
              </div>
            );
          })
        )}
      </div>

      {/* QR Code Modal */}
      <QRCodeModal
        isOpen={qrModalOpen}
        onClose={() => setQrModalOpen(false)}
        qrCodeData={qrCodeData}
      />
    </div>
  );
}
