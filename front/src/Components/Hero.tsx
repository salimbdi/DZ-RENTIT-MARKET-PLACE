"use client"

export default function Hero() {
  return (
    <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden bg-[url('/background.jpg')] bg-cover bg-center">
      
      {/* Overlay - Custom gradient to match your CSS */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-black/30 to-black/50"></div>

      {/* Content */}
      <div className="relative z-10 text-center color-white px-5 pt-[120px] pb-[60px] max-w-[800px]">
        <h1 className="text-white text-[52px] font-bold mb-5 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] leading-tight">
          Borrow instead of buying
        </h1>
        
        <p className="text-white text-xl mb-10 opacity-95 drop-shadow-[0_1px_5px_rgba(0,0,0,0.5)]">
          The trusted platform to borrow the things you need and make money from the things you own.
        </p>

        {/* Search Bar */}
        <div className="flex items-center bg-white rounded-full p-2 pl-6 shadow-[0_10px_40px_rgba(0,0,0,0.3)] max-w-[600px] mx-auto mb-6">
          <span className="text-xl text-gray-400 mr-3">🔍</span>
          <input 
            type="text" 
            placeholder="Search for what you want to rent" 
            className="flex-1 border-none outline-none text-base text-gray-800 bg-transparent placeholder-gray-400" 
          />
          <button className="bg-[#58bd53] hover:bg-[#4aaa3f] text-white py-3.5 px-8 rounded-full text-base font-semibold transition-colors duration-300">
            Search
          </button>
        </div>

        {/* Filters */}
        <div className="flex justify-center gap-10 flex-wrap">
          {/* Filter Location */}
          <div className="flex items-center gap-2 text-white text-[15px]">
            <span className="w-5 h-5 flex items-center justify-center">
              <img src="/icons/location_on.svg" alt="location" className="w-full h-full" />
            </span>
            <span>Set location</span>
            <span className="text-[#58bd53] cursor-pointer font-medium hover:underline">(change)</span>
          </div>

          {/* Filter Date */}
          <div className="flex items-center gap-2 text-white text-[15px]">
            <span className="w-5 h-5 flex items-center justify-center">
              <img src="/icons/Calendar.svg" alt="calendar" className="w-full h-full" />
            </span>
            <span>Select Date</span>
            <span className="text-[#58bd53] cursor-pointer font-medium hover:underline">(change)</span>
          </div>
        </div>
      </div>
    </section>
  )
}
