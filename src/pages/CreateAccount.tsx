import React from "react";
import background from "../assets/CreateAccount.jpg";
import logo from "../assets/logoo.png"; 
import {
  FaGoogle,
  FaFacebook,
  FaApple,
  FaUser,
  FaEnvelope,
  FaLock,
} from "react-icons/fa";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const CreateAccount = () => {
  return (
    <div
      // MODIFIED: Reverted to min-h-screen for flexibility and removed overflow-hidden 
      // This allows the inner element to manage overflow more gracefully.
      className="min-h-screen w-full flex items-center justify-center bg-cover bg-center font-sans p-4"
      style={{ backgroundImage: `url(${background})` }}
    >
      
      
      {/* MODIFIED: Added py-8 for padding and max-h-full for max height constraint */}
      <div className="relative z-10 w-full max-w-7xl flex justify-start items-center max-h-full pl-3 py-8"> 
        
        {/* Left Side: Form Box - Smallest possible size and dynamic height control */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          
          className="bg-white/1 p-4 rounded-3xl border border-white/20 max-w-md mx-auto lg:mx-0 h-full max-h-full overflow-y-auto"
        >
          {/* Title block margin remains mb-4 */}
          <div className="flex flex-col items-center mb-4">
            
         <img 
           src={logo} 
           alt="Dz-RentIT Logo" 
          
           className="w-32 mx-auto block mb-2" 
              />
            <h1 className="text-white text-3xl font-bold">Create Account</h1>
            <p className="text-gray-200 text-center text-sm mt-2">
              Welcome! enter your details and start creating, 
              collecting and renting objects.
            </p>
          </div>

          {/* Form spacing remains space-y-4 */}
          <form className="space-y-4">
            <InputField icon={<FaUser />} placeholder="Username" type="text" />
            <InputField
              icon={<FaEnvelope />}
              placeholder="Email"
              type="email"
            />
            <InputField
              icon={<FaLock />}
              placeholder="Password"
              type="password"
            />
            <InputField
              icon={<FaLock />}
              placeholder="Confirm Password"
              type="password"
            />

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-3/4 mx-auto block bg-[#803182] hover:bg-[#6a296b] text-white font-bold py-3 rounded-full transition-colors shadow-lg shadow-[#803182]/30"
              >Create account
            </motion.button>
            
          </form>

          {/* Separator margin remains my-6 */}
          <div className="flex items-center my-6">
            <div className="flex-grow border-t border-white/20"></div>
            <span className="mx-4 text-white/60 text-xs uppercase tracking-widest">
              Or
            </span>
            <div className="flex-grow border-t border-white/20"></div>
          </div>

          {/* Social button spacing remains space-y-3 */}
          <div className="space-y-3">
            <SocialButton
              icon={<FaGoogle className="text-red-500" />}
              text="Sign up with Google"
            />
            <SocialButton
              icon={<FaFacebook className="text-blue-600" />}
              text="Sign up with Facebook"
            />
            <SocialButton
              icon={<FaApple className="text-black" />}
              text="Sign up with Apple"
            />
          </div>

          {/* Login Link - margin remains mt-4 */}
          <p className="text-center text-black text-sm mt-4">
            Already have an account?
            <Link
              to="/login"
              className="font-bold text-black ml-2 hover:underline"
            >
              LOGIN HERE
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

// Reusable Components with Motion
const InputField = ({ icon, placeholder, type }) => (
  // Outer div: Used to center the content horizontally
  <div className="flex justify-center"> 
    
    {/* Inner div: Acts as a relative container for the input and the absolutely positioned icon. 
        It has the same width as the input (w-5/6) and is centered by the parent flexbox. */}
    <div className="relative w-3/4">
      
      {/* 1. ICON POSITION: The icon is now positioned absolutely relative to this inner container. 
         We set 'left-4' to be 4 units inside the left edge of the input. */}
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#803182]/60">
        {icon}
      </span>
      
      {/* 2. INPUT FIELD: It now takes the full width of the relative container (w-full), 
         and we reduce the left padding (pl-12 -> pl-10) to pull the text closer to the icon. */}
      <input
        type={type}
        placeholder={placeholder}
        // MODIFIED: Changed w-5/6, mx-auto, block to w-full (of the parent relative container)
        // Adjusted padding-left (pl-10) for the icon.
        className="w-full bg-white rounded-full py-2.5 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-[#803182] transition-all text-[#824383] placeholder:text-[#803182]/40 shadow-inner"
      />
    </div>
  </div>
);

const SocialButton = ({ icon, text }) => (
  <motion.button
    whileHover={{ y: -2, backgroundColor: "#f9fafb" }}
    whileTap={{ scale: 0.95 }}
    className="w-full bg-white flex items-center justify-center gap-3 py-2.5 rounded-full shadow-md transition-all"
  >
    {icon}
    <span className="text-gray-600 text-sm font-semibold">{text}</span>
  </motion.button>
);

export default CreateAccount;