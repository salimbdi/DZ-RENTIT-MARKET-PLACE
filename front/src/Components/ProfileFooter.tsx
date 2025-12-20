import React from 'react';
import { MapPin, Mail, Phone } from 'lucide-react'; // Using Lucide for contact icons
import logopic from '../assets/logoo.png'; 

const ProfileFooter = () => {
    
    // Define the data for the link columns
    const footerLinks = [
        {
            title: "Solutions",
            links: ["Rent Items", "Share Belongings", "Flexible Booking"],
        },
        {
            title: "Platform",
            links: ["Dashboard", "Availability", "Item Management"],
        },
        {
            title: "Company",
            links: ["About Us", "Our Vision", "Contact"],
        },
    ];

    return (
        <footer className="bg-purple-900 text-white pt-10 pb-4">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Main Content Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    
                    {/* 1. Brand/Contact Column (Leftmost) */}
                    <div className="space-y-4">
                        {/* Logo and Brand Name */}
                        <div className="flex items-center space-x-2">
                            {/* Placeholder for your actual logo import */}
                            <img 
                                 
                                src={logopic} 
                                alt="Dz-RentIT Logo" 
                                className="w-8 h-8"
                            />
                            <h3 className="text-xl font-bold text-yellow-500">Dz-RentIT</h3>
                        </div>
                        
                        {/* Description */}
                        <p className="text-sm text-gray-200 leading-relaxed">
                            Smart peer-to-peer item sharing and renting for owners and renters accross Algeria
                        </p>
                        
                        {/* Contact Info */}
                        <div className="space-y-2 text-sm">
                            <div className="flex items-center">
                                <MapPin className="w-4 h-4 mr-2 flex-shrink-0" />
                                <span className="text-gray-200">Algiers, Algeria</span>
                            </div>
                            <div className="flex items-center">
                                <Mail className="w-4 h-4 mr-2 flex-shrink-0" />
                                <span className="text-gray-200">contact@rent-it.dz</span>
                            </div>
                            <div className="flex items-center">
                                <Phone className="w-4 h-4 mr-2 flex-shrink-0" />
                                <span className="text-gray-200">+213 (0) 21 xx xx xx</span>
                            </div>
                        </div>
                    </div>

                    {/* 2. Links Columns (Middle Columns) */}
                    {footerLinks.map((col, colIndex) => (
                        <div key={colIndex} className="space-y-3">
                            <h4 className="text-lg font-semibold text-yellow-500 mb-3">{col.title}</h4>
                            <ul className="space-y-2">
                                {col.links.map((link, linkIndex) => (
                                    <li key={linkIndex}>
                                        <a 
                                            href="#" 
                                            className="text-sm text-gray-300 hover:text-white transition-colors"
                                        >
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                    
                    {/* Hidden Column for layout balance on large screens if needed, otherwise removed */}
                </div>
                
                {/* --- Separator and Bottom Links --- */}
                <div className="mt-8 border-t border-purple-800 pt-4 flex flex-col sm:flex-row justify-between items-center">
                    
                    {/* Copyright */}
                    <p className="text-xs text-yellow-500 font-semibold order-2 sm:order-1 mt-3 sm:mt-0">
                        @2025 Dz-RentIT All rights reserved
                    </p>
                    
                    {/* Privacy/Terms Links */}
                    <div className="flex space-x-4 text-sm order-1 sm:order-2">
                        <a href="#" className="text-gray-300 hover:text-white transition-colors">Privacy</a>
                        <a href="#" className="text-gray-300 hover:text-white transition-colors">Terms</a>
                        <a href="#" className="text-gray-300 hover:text-white transition-colors">Security</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default ProfileFooter;