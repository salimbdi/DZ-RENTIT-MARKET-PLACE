"use client";

export default function TopList() {
  return (
    <section className="py-20 px-5 bg-white text-center">
      <div className="max-w-xl mx-auto">
        <div className="w-36 h-36 bg-gradient-to-br from-purple-700 to-purple-800 rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_10px_30px_rgba(124,58,237,0.3)]">
          <img src="/cup.png" alt="Cup Icon" className="w-12 h-12" />
        </div>

        <h2 className="text-3xl font-bold text-gray-900 mb-6">Top list 2024</h2>

        <p className="text-gray-600 leading-relaxed mb-2">
          Are you unsure about what you can actually rent out on a platform where you can rent (almost) anything?
        </p>
        <p className="text-gray-600 leading-relaxed mb-2">
          Let yourself be inspired by the list of the most rented products on Dz_RentIT last year.
        </p>
        <p className="text-gray-600 leading-relaxed">
          The list includes old, well-known products as well as entirely new categories.
        </p>
      </div>
    </section>
  );
}
