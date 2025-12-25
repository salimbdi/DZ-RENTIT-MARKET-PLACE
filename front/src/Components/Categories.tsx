"use client";

export default function Categories() {
  const mainCategories: string[] = ["All categories", "Film & Photography"];
  const subCategories: string[] = [
    "Carpet & Upholstery Cleaners",
    "Projector",
    "Party Lights",
    "Smoke Machine",
    "Laptops",
    "Mobile Phones",
    "Keyboard",
    "Power Station",
    "Pressure Washer",
    "Folding Chairs",
    "Clothes Rack",
    "Cable reels and Electric Cable",
    "TV",
    "Bass Guitar",
    "Circular Saw",
  ];

  return (
    <section className="py-16 px-5 bg-gray-50">
      <div className="max-w-[1000px] mx-auto text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">
          Or browse our most popular categories...
        </h2>

        <div className="flex justify-center gap-0 mb-10">
          {mainCategories.map((cat, idx) => (
            <button
              key={idx}
              className={`px-8 py-3 text-base font-medium cursor-pointer transition-all duration-300 font-inherit border-none ${
                idx === 0
                  ? "bg-purple-700 text-white rounded-l-[30px]"
                  : "bg-gray-300 text-gray-800 rounded-r-[30px]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {subCategories.map((cat, idx) => (
            <button
              key={idx}
              className="px-5 py-2 bg-white border-2 border-purple-700 rounded-[25px] text-purple-700 text-sm font-medium cursor-pointer transition-colors duration-200 font-inherit hover:bg-purple-700 hover:text-white"
            >
              {cat}
            </button>
          ))}
        </div>

        <button className="px-7 py-3 bg-white border-2 border-gray-800 rounded-[25px] text-gray-800 text-base font-medium cursor-pointer transition-colors duration-200 font-inherit hover:bg-gray-800 hover:text-white">
          Go to category overview
        </button>
      </div>
    </section>
  );
}
