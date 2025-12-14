import React from 'react';

import ProfileHeader from "../components/ProfileHeader";
import ProfileCard from "../components/ProfileCard";
import ProfileAboutV from "../components/ProfileAboutV";
import BioV from "../components/BioV"; 
import ProfileContactsCard from "../components/ProfileContactsCard";
import ProfileItems from '../components/ProfileItems';
import ProfileFooter from '../components/ProfileFooter';


function ProfileVisitor() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      
      {/* 1. HEADER (Full Width, Top Place) */}
      <ProfileHeader />

      {/* 2. MAIN LAYOUT GRID (Below Header) */}
      <div className="p-4 md:p-8 flex flex-col lg:flex-row gap-8 max-w-7xl mx-auto">
        
        {/* === LEFT SECTION: PROFILE ABOUT (Fixed Width Column) === */}
        <div className="lg:w-1/3 w-full space-y-8">
          <ProfileAboutV />
        </div>
        
        {/* === RIGHT SECTION: PROFILE CARD, BIO, CONTACTS (Flexible Column) === */}
        <div className="lg:w-2/3 w-full flex flex-col space-y-8">
          
          {/* A. UPPER RIGHT SECTION: PROFILE CARD */}
          <div className="w-full">
            <ProfileCard />
          </div>

          {/* B. LOWER RIGHT SECTION: BIO & CONTACTS (Divided into two columns) */}
          {/* *** MODIFIED THIS SECTION: xl: changed to lg: *** */}
          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* B-LEFT: BIO */}
            <div className="lg:w-2/3 w-full">
              <BioV />
            </div>
            
            {/* B-RIGHT: PROFILE CONTACTS CARD */}
            <div className="lg:w-1/3 w-full">
              <ProfileContactsCard />
            </div>
          </div>
          
        </div>
      </div>
    
      <ProfileFooter/>
    </div>
    
  );
}

export default ProfileVisitor;