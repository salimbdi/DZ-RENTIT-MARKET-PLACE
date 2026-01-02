import React, { FC } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  User,
  Cake,
  MapPin,
  Mail,
  Phone,
  ShoppingCart,
  MessageSquare,
} from "lucide-react";

// --- Reusable Detail Row Component ---
interface DetailRowProps {
  icon: React.ComponentType<{ className?: string }>;
  label?: string;
  value: string;
}

const DetailRow: FC<DetailRowProps> = ({ icon: Icon, label, value }) => (
  <motion.div
    className="flex items-start py-3 border-b border-gray-100 last:border-b-0"
    initial={{ opacity: 0, x: -10 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.3 }}
  >
    <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center text-purple-700 mt-0.5">
      <Icon className="w-5 h-5" />
    </div>
    <div className="ml-4 flex flex-col">
      <span className="text-gray-900 text-base font-medium">{value}</span>
      {/* Optional label */}
      {/* <span className="text-gray-500 text-xs uppercase tracking-wider">{label}</span> */}
    </div>
  </motion.div>
);

// --- Main Profile About Card Component ---
const ProfileAbout: FC = () => {
  const navigate = useNavigate();
  const profileDetails = [
    { icon: User, value: "Male" },
    { icon: Cake, value: "Born June 26, 1980" },
    { icon: MapPin, value: "2239 Hog Camp Schaumburg" },
    { icon: Mail, value: "charles5182@ummoh.com" },
    { icon: Phone, value: "33757005467" },
  ];

  return (
    <div className="relative w-full max-w-sm mx-auto my-8">
      {/* 1. About Info Card */}
      <motion.div
        className="bg-white p-6 rounded-3xl shadow-xl overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        {/* Header Section */}
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-purple-800">About</h3>
          <motion.button
            className="border border-purple-800 text-purple-800 font-medium py-2 px-4 rounded-full text-sm transition-colors"
            whileHover={{ backgroundColor: "#EDE7F6" }} // Light hover background
            whileTap={{ scale: 0.98 }}
          >
            Edit Profile
          </motion.button>
        </div>

        {/* Details List */}
        <div className="space-y-1">
          {profileDetails.map((detail, index) => (
            <DetailRow key={index} icon={detail.icon} value={detail.value} />
          ))}
        </div>
      </motion.div>

      {/* 2. Floating Action Buttons (Basket & Message) */}
      <div className="flex justify-center space-x-4 mt-6">
        {/* Basket Button */}
        <motion.button
          className="flex items-center justify-center gap-2 bg-white border border-purple-800 text-purple-800 font-semibold py-3 px-6 rounded-full shadow-lg transition-colors"
          whileHover={{ scale: 1.05, backgroundColor: "#F3E5F5" }}
          whileTap={{ scale: 0.95 }}
        >
          Basket <ShoppingCart className="w-5 h-5" />
        </motion.button>

        {/* Message Button */}
        <motion.button
          onClick={() => navigate("/dashboard/messages")}
          className="flex items-center justify-center gap-2 bg-purple-800 text-white font-semibold py-3 px-6 rounded-full shadow-lg transition-colors hover:bg-purple-900"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Message <MessageSquare className="w-5 h-5" />
        </motion.button>
      </div>
    </div>
  );
};

export default ProfileAbout;
