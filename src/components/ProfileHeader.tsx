import React from 'react';
import { Search } from 'lucide-react'; 
import logopic from '../assets/logoo.png'; 
import ppic from '../assets/profilepic.jpg';

const ProfileHeader = () => {
  
  const logoSrc = logopic; 
  const avatarSrc = ppic; 

  return (
    <>
      {/* Main Header Component */}
      <header className="flex items-center justify-between bg-purple-900 shadow-xl min-h-[80px] p-4 md:px-8">
        
        {/* 1. Logo Container (Left) */}
        <div className="flex items-center space-x-2">
          
          {/* LOGO: Smaller width */}
          <img 
            src={logoSrc} 
            alt="Dz-RentIT Logo" 
            className="w-20 block transition duration-300 hover:scale-[1.03] cursor-pointer"
          />
          
          <span className="text-2xl font-bold text-white hidden sm:block"></span>
        </div>

        {/* 2. Central Search Bar */}
        <div className="flex-1 max-w-xl mx-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search"
              className="w-full py-3 pl-12 pr-4 text-gray-800 bg-white rounded-lg shadow-lg focus:ring-4 focus:ring-purple-400 focus:outline-none transition duration-300 ease-in-out"
            />
            {/* Search Icon */}
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-purple-600" />
          </div>
        </div>

        {/* 3. User Profile/Logout Section (Right) */}
        <div className="flex items-center space-x-3 text-white">
          <div className="flex flex-col items-end leading-tight text-right">
            <span className="font-semibold text-base">Charles Deo</span>
            <a 
              href="#" 
              className="text-sm opacity-75 hover:opacity-100 hover:underline transition duration-200"
            >
              Log out
            </a>
          </div>

          {/* User Avatar Container */}
          <div className="h-12 w-12 rounded-full ring-2 ring-white hover:ring-4 hover:ring-yellow-400 transition duration-300 ease-in-out cursor-pointer overflow-hidden">
            {/* PROFILE PIC */}
            <img 
              src={avatarSrc} 
              alt="User Avatar" 
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </header>
    </>
  );
};

export default ProfileHeader;
