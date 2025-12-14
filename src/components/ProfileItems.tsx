import React, { FC } from 'react';
import { motion } from 'framer-motion';
// Icons from Lucide: Star for rating, Plus for the button
import { Star, Plus } from 'lucide-react'; 
import i1 from '../assets/item1.png' ;
import i2 from '../assets/item2.png' ;
import i3 from '../assets/item3.png' ;
import i4 from '../assets/item4.png' ;
import pp from '../assets/profilepic.jpg' ;

// --- Props Interface for RentalItemCard ---
interface RentalItemCardProps {
  imageSrc: string;
  name: string;
  rating: number;
  price: string;
  profilePicSrc: string;
}

// --- Reusable Rental Item Card Component ---
const RentalItemCard: FC<RentalItemCardProps> = ({ imageSrc, name, rating, price, profilePicSrc }) => {
    
    // Renders STARS based on the rating (5 maximum)
    const renderStars = () => {
        const stars = [];
        for (let i = 0; i < 5; i++) {
            const isFilled = i < rating;
            stars.push(
                <Star
                    key={i}
                    className={`w-4 h-4 transition-colors duration-200 ${
                        isFilled ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 fill-gray-200'
                    }`}
                />
            );
        }
        return <div className="flex space-x-0.5">{stars}</div>;
    };

    return (
        <motion.div
            className="flex-shrink-0 w-72 bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            whileHover={{ y: -5, boxShadow: "0 10px 15px rgba(0, 0, 0, 0.1)" }}
        >
            {/* Image Container - h-40 defines the height of the image box */}
            <div className="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden">
                <img 
                    src={imageSrc} 
                    alt={name} 
                    className="w-full h-full object-cover" 
                />
                
                {/* Profile Pic Overlay */}
                <div className="absolute bottom-2 right-2 w-8 h-8 rounded-full border-2 border-white overflow-hidden shadow-md">
                    <img src={profilePicSrc} alt="User" className="w-full h-full object-cover" />
                </div>
            </div>

            {/* Content */}
            <div className="p-4">
                {renderStars()}
                <p className="text-gray-900 font-semibold mt-1 mb-2 truncate">{name}</p>
                <p className="text-purple-700 font-bold text-sm">{price}</p>
                
                {/* Remove Button */}
                <motion.button
                    className="mt-3 w-full border border-purple-400 text-purple-700 font-medium py-1.5 rounded-xl text-sm transition-colors hover:bg-purple-50"
                    whileTap={{ scale: 0.98 }}
                >
                    Remove
                </motion.button>
            </div>
        </motion.div>
    );
};

// --- Main Rental Slider Component ---
const ProfileItems: FC = () => {
    // Placeholder Data for the slider (Simulates items added to the profile)
    const rentalItems: RentalItemCardProps[] = [
        { 
            name: "K2 karcher pressure washer", 
            rating: 5, 
            price: "DZD 80 - 220/ day", 
            imageSrc: i1, 
            profilePicSrc: pp 
        },
        { 
            name: "Sigma 16-28mm 2.8 e mount - full frame lens", 
            rating: 4, 
            price: "DZD 160 - 250/ day", 
            imageSrc: i2, 
            profilePicSrc: pp 
        },
        { 
            name: "Bosch corded drill with bits and extra hand tools", 
            rating: 3, 
            price: "DZD 150 - 200/ day", 
            imageSrc: i3, 
            profilePicSrc: pp 
        },
        { 
            name: "DJI Mavic Pro Drone Kit", 
            rating: 5, 
            price: "DZD 300 - 450/ day", 
            imageSrc: i4, 
            profilePicSrc: pp 
        },
    ];

    return (
        <div className="w-full max-w-7xl mx-auto py-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 px-4">
                Browse my Rentals
            </h2>

            {/* Horizontal Slider/Scroller Container */}
            <div className="flex space-x-6 pb-4 px-4 overflow-x-auto scrolling-touch">
                
                {rentalItems.map((item, index) => (
                    <RentalItemCard 
                        key={index}
                        {...item}
                    />
                ))}
            </div>

            {/* Add New Item Button (Centered below the slider) */}
            <div className="flex justify-center mt-10">
                <motion.button
                    className="flex items-center gap-2 bg-white border-2 border-purple-400 text-purple-700 font-semibold py-3 px-8 rounded-full shadow-md transition-colors hover:bg-purple-50"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    Add new Item <Plus className="w-5 h-5" />
                </motion.button>
            </div>
        </div>
    );
};

export default ProfileItems;
