import { useState } from "react";
import { Bell, MessageSquare, Star, AlertCircle, CheckCircle } from "lucide-react";
import { notifications as initialNotifications } from "../../data/mockDashboardData";

type NotificationType = "rental" | "message" | "review" | "system" | string;

export default function DashboardNotifications() {
  const [notifications, setNotifications] = useState(initialNotifications);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleMarkAllRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
    console.log("[v0] Marked all notifications as read");
  };

  const handleNotificationClick = (id: string | number) => {
    setNotifications(notifications.map((n) => (n.id === id ? { ...n, read: true } : n)));
    console.log("[v0] Marked notification as read:", id);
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
    default: "bg-gray-100 text-gray-600",
  };

  return (
    <div className="max-w-[900px]">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Notifications</h1>
          <p className="text-gray-500">
            You have {unreadCount} unread notification{unreadCount !== 1 ? "s" : ""}
          </p>
        </div>

        <button
          onClick={handleMarkAllRead}
          className="border border-gray-200 rounded-lg px-5 py-2 text-sm font-medium text-gray-900 hover:bg-gray-50 transition w-full md:w-auto"
        >
          Mark all as read
        </button>
      </div>

      {/* Notifications list */}
      <div className="flex flex-col gap-3">
        {notifications.map((notification) => {
          const Icon = getIcon(notification.type);

          return (
            <div
              key={notification.id}
              onClick={() => handleNotificationClick(notification.id)}
              className={`relative flex gap-4 p-5 rounded-xl border cursor-pointer transition ${
                notification.read
                  ? "bg-white border-gray-200 hover:shadow-sm"
                  : "bg-purple-50 border-purple-200 hover:shadow-md"
              }`}
            >
              {/* Icon */}
              <div
                className={`w-12 h-12 rounded-lg flex items-center justify-center shrink-0 ${
                  iconStyles[notification.type] || iconStyles.default
                }`}
              >
                <Icon size={20} />
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3 className="text-sm text-gray-900 leading-relaxed mb-1">{notification.message}</h3>
                <span className="text-xs text-gray-400">{notification.time}</span>
              </div>

              {/* Unread dot */}
              {!notification.read && (
                <span className="absolute top-6 right-5 w-2.5 h-2.5 rounded-full bg-purple-600" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
