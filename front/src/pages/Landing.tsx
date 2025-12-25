import { Link } from "react-router-dom";

export default function Landing() {
  const categories = [
    { name: "Photography", icon: "📷", items: "234 items" },
    { name: "Vehicles", icon: "🚗", items: "156 items" },
    { name: "Camping", icon: "⛺", items: "89 items" },
    { name: "Sports", icon: "⚽", items: "312 items" },
    { name: "Electronics", icon: "💻", items: "445 items" },
    { name: "Tools", icon: "🔧", items: "178 items" },
  ];

  return (
    <div className="w-full min-h-screen bg-gray-100">
      {/* Hero Section */}
      <section
        className="pt-14 pb-14 px-8 text-center
                   bg-gradient-to-br from-gray-100 to-white
                   min-h-[400px] flex items-center justify-center
                   mt-14"
      >
        <div className="max-w-xl mx-auto">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-3 leading-tight md:text-4xl">
            Rent anything, anytime
          </h1>
          <p className="text-base text-gray-600 mb-6 leading-relaxed md:text-sm">
            Unlock a world of possibilities. Connect with owners and renters seamlessly to rent anything you need,
            whenever you need it.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="./SignupPage.tsx"
              className="bg-[#e0a27b] text-white px-7 py-3 rounded-md font-semibold
                         text-sm transition duration-300 hover:bg-[#d4915c] hover:-translate-y-0.5"
            >
              Get Started
            </Link>
            <Link
              to="/login"
              className="bg-white text-[#e0a27b] border-2 border-[#e0a27b] px-7 py-3 rounded-md font-semibold
                         text-sm transition duration-300 hover:bg-[#e0a27b] hover:text-white"
            >
              Explore More
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-12 px-8 max-w-[1200px] mx-auto">
        <h2 className="text-4xl font-extrabold text-gray-900 text-center mb-2 md:text-3xl">How It Works</h2>
        <div className="grid gap-6 grid-cols-[repeat(auto-fit,minmax(220px,1fr))]">
          {[
            {
              number: 1,
              title: "Create Account",
              description: "Sign up and set up your profile in minutes",
            },
            {
              number: 2,
              title: "Browse Items",
              description: "Explore thousands of items available to rent",
            },
            {
              number: 3,
              title: "Rent & Enjoy",
              description: "Rent anything instantly and enjoy hassle-free experience",
            },
          ].map(({ number, title, description }) => (
            <div
              key={number}
              className="bg-white p-7 rounded-lg shadow-md text-center"
              role="region"
              aria-labelledby={`step-${number}`}
            >
              <div className="w-11 h-11 bg-[#e0a27b] text-white rounded-full flex items-center justify-center mx-auto mb-3 font-bold text-xl">
                {number}
              </div>
              <h3 id={`step-${number}`} className="text-lg font-semibold text-gray-900 mb-2">
                {title}
              </h3>
              <p className="text-gray-600 text-sm">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-12 px-8 max-w-[1200px] mx-auto">
        <h2 className="text-4xl font-extrabold text-gray-900 text-center mb-2 md:text-3xl">Featured Categories</h2>
        <p className="text-center text-gray-600 text-sm mb-10 leading-relaxed max-w-xl mx-auto">
          Discover items across popular categories. Whatever you need, we have got you covered.
        </p>
        <div className="grid gap-5 grid-cols-[repeat(auto-fit,minmax(160px,1fr))]">
          {categories.map(({ name, icon, items }) => (
            <div
              key={name}
              className="bg-white p-7 rounded-lg text-center cursor-pointer border border-gray-200 shadow-sm
                         transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg"
              role="article"
              tabIndex={0}
              aria-label={`${name} category with ${items}`}
            >
              <div className="text-4xl mb-2 bg-[#f5f0ea] w-15 h-15 flex items-center justify-center rounded-md mx-auto">
                {icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{name}</h3>
              <p className="text-gray-600 text-xs m-0">{items}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12 px-8 max-w-[1200px] mx-auto">
        <h2 className="text-4xl font-extrabold text-gray-900 text-center mb-4 md:text-3xl">What Our Users Say</h2>
        <div
          className="bg-white max-w-xl mx-auto p-10 rounded-lg shadow-md text-center"
          role="region"
          aria-label="User testimonial"
        >
          <p className="text-xl text-gray-900 mb-6 italic">
            "Unlock a world of possibilities — rent anything, anytime."
          </p>
          <div className="flex justify-center items-center gap-4">
            <div className="w-11 h-11 bg-[#e0a27b] text-white rounded-full flex items-center justify-center font-bold text-base">
              EM
            </div>
            <div className="text-left">
              <p className="text-gray-900 font-semibold text-sm m-0">Elon Musk</p>
              <p className="text-gray-600 text-xs m-0">Communication Manager</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
