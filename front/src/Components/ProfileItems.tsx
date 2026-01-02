import React, { FC, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
// Icons from Lucide: Star for rating, Plus for the button
import { Star, Plus } from 'lucide-react'; 
import api from '../services/api';
import { useAuth } from '../contexts/AuthContext';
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
  productId?: string;
}

// --- Reusable Rental Item Card Component ---
const RentalItemCard: FC<RentalItemCardProps> = ({ imageSrc, name, rating, price, profilePicSrc, productId }) => {
    const navigate = useNavigate();
    
    const handleClick = () => {
        if (productId) {
            navigate(`/item/${productId}`);
        }
    };
    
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
            className="flex-shrink-0 w-72 bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 cursor-pointer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            whileHover={{ y: -5, boxShadow: "0 10px 15px rgba(0, 0, 0, 0.1)" }}
            onClick={handleClick}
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
interface ProfileItemsProps {
    userId?: string;
}

const ProfileItems: FC<ProfileItemsProps> = ({ userId }) => {
    const [rentalItems, setRentalItems] = useState<RentalItemCardProps[]>([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();

    useEffect(() => {
        if (userId || user?.id) {
            fetchUserProducts(userId || user.id);
        }
    }, [userId, user?.id]);

    const fetchUserProducts = async (ownerId: string) => {
        try {
            setLoading(true);
            const response = await api.getProducts({ owner_id: ownerId });
            if (response.success && response.data.products) {
                const products = response.data.products.map((product: any) => ({
                    name: product.title,
                    rating: product.owner?.average_rating || 0,
                    price: `DZD ${product.price}/ day`,
                    imageSrc: product.product_photos?.[0]?.url || i1,
                    profilePicSrc: product.owner?.profile_picture || pp,
                    productId: product.product_id
                }));
                setRentalItems(products);
            }
        } catch (error) {
            console.error('Error fetching user products:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="w-full max-w-7xl mx-auto py-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 px-4">
                    Browse my Rentals
                </h2>
                <div className="flex justify-center py-12">
                    <div className="text-gray-500">Loading items...</div>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full max-w-7xl mx-auto py-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 px-4">
                Browse my Rentals
            </h2>

            {rentalItems.length === 0 ? (
                <div className="text-center py-12 px-4">
                    <p className="text-gray-500 mb-4">No items available</p>
                </div>
            ) : (
                /* Horizontal Slider/Scroller Container */
                <div className="flex space-x-6 pb-4 px-4 overflow-x-auto scrolling-touch">
                    {rentalItems.map((item, index) => (
                        <RentalItemCard 
                            key={item.productId || index}
                            {...item}
                        />
                    ))}
                </div>
            )}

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