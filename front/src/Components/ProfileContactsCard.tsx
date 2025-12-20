import React, { FC } from 'react';
import { motion } from 'framer-motion';
import userpic from '../assets/user.jpg'; // <-- Imported userpic

// --- Props types ---
interface UserListItemProps {
    avatarSrc: string;
    name: string;
    detail: string;
    status?: 'online' | 'busy' | null;
    timeAgo?: string;
}

interface ActiveUser {
    name: string;
    detail: string;
    status: 'online' | 'busy' | null;
    timeAgo: string;
    avatarSrc: string;
}

interface SuggestedUser {
    name: string;
    detail: string;
    avatarSrc: string;
}

// --- Reusable User List Item Component ---
const UserListItem: FC<UserListItemProps> = ({ avatarSrc, name, detail, status, timeAgo }) => {
    // Determine the status color for the dot and text
    let statusColor = '';
    let statusText = '';

    if (status === 'online') {
        statusColor = 'bg-green-500';
        statusText = 'Online';
    } else if (status === 'busy') {
        statusColor = 'bg-red-500';
        statusText = 'Busy';
    } else {
        // Default for 'You Might Know' (no status dot)
        statusColor = 'hidden';
        statusText = detail;
    }

    return (
        <motion.div
            className="flex items-center py-3 border-b border-gray-100 last:border-b-0 cursor-pointer hover:bg-gray-50 transition-colors"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
        >
            {/* Avatar Container */}
            <div className="relative flex-shrink-0 w-12 h-12 rounded-full overflow-hidden mr-3">
                <img
                    src={avatarSrc} // <-- Image source is used here
                    alt={name}
                    className="w-full h-full object-cover"
                />
                {/* Status Dot (Only for 'Active' section) */}
                <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${statusColor}`}></div>
            </div>

            {/* User Info */}
            <div className="flex-1">
                <p className="text-gray-900 text-base font-semibold">{name}</p>
                <p className={`text-sm ${status ? 'text-gray-500' : 'text-purple-600'}`}>
                    {status ? statusText : detail}
                </p>
            </div>

            {/* Time Ago (Only for 'Active' section) */}
            {timeAgo && (
                <span className="text-xs text-gray-400 ml-4">{timeAgo}</span>
            )}
        </motion.div>
    );
};

// --- Main Profile Contacts Card Component ---
const ProfileContactsCard: FC = () => {
    
    // FIX APPLIED HERE: Replacing all placeholder string paths with the imported 'userpic' variable
    const suggestedUsers: SuggestedUser[] = [
        { name: "Eddie Lobanovskiy", detail: "laboanovskiy@gmail.com", avatarSrc: userpic },
        { name: "Alexey Stave", detail: "alexeyst@gmail.com", avatarSrc: userpic },
        { name: "Anton Tkacheve", detail: "tkacheveanton@gmail.com", avatarSrc: userpic },
    ];

    const activeUsers: ActiveUser[] = [
        { name: "Shelby Goode", detail: "Online", status: 'online', timeAgo: "1 min ago", avatarSrc: userpic },
        { name: "Robert Bacins", detail: "Busy", status: 'busy', timeAgo: "9 min ago", avatarSrc: userpic },
        { name: "John Carilo", detail: "Online", status: 'online', timeAgo: "15 min ago", avatarSrc: userpic },
        { name: "Adriene Watson", detail: "Online", status: 'online', timeAgo: "21 min ago", avatarSrc: userpic },
    ];

    // Framer Motion variants for simple fade-in
    const cardVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, delay: 0.1 }
        }
    };

    return (
        <div className="w-full max-w-sm mx-auto space-y-6">

            {/* 1. You Might Know Card */}
            <motion.div
                className="bg-white p-6 rounded-3xl shadow-xl overflow-hidden"
                initial="hidden"
                animate="visible"
                variants={cardVariants}
            >
                <h3 className="text-2xl font-bold text-purple-700 mb-4">
                    You might know
                </h3>

                {suggestedUsers.map((user, index) => (
                    <UserListItem
                        key={index}
                        avatarSrc={user.avatarSrc}
                        name={user.name}
                        detail={user.detail}
                        status={null} // No status dot for suggested users
                    />
                ))}
            </motion.div>

            {/* 2. Active Users Card */}
            <motion.div
                className="bg-white p-6 rounded-3xl shadow-xl overflow-hidden"
                initial="hidden"
                animate="visible"
                variants={cardVariants}
            >
                <h3 className="text-2xl font-bold text-purple-700 mb-4">
                    Active
                </h3>

                {activeUsers.map((user, index) => (
                    <UserListItem
                        key={index}
                        avatarSrc={user.avatarSrc}
                        name={user.name}
                        detail={user.detail}
                        status={user.status}
                        timeAgo={user.timeAgo}
                    />
                ))}
            </motion.div>
        </div>
    );
};

export default ProfileContactsCard;