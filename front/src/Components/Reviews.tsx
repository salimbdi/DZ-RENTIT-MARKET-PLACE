"use client";

interface Review {
  id: number;
  text: string;
  rating: number;
  item: string;
  time: string;
}

export default function Reviews() {
  const reviews: Review[] = [
    {
      id: 1,
      text: "Easy and everything went smoothly - James was great to deal with and responded s ...",
      rating: 5,
      item: "Morten D rented Roof Box Exodus 360L Black car Luggage ...",
      time: "an hour ago",
    },
    {
      id: 2,
      text: "Thank you so much for every thing you are the best",
      rating: 5,
      item: "Faezeh B rented Sony 50mm F1.4 GM Prime Lens (Sony 50...",
      time: "an hour ago",
    },
    {
      id: 3,
      text: "So helpful and quick to reply! ❤",
      rating: 5,
      item: "Hannah G rented Slim portable treadmill 1-12km/h studio film p...",
      time: "an hour ago",
    },
    {
      id: 4,
      text: "Excellent b",
      rating: 5,
      item: "Sarah L rented",
      time: "2 hours ago",
    },
  ];

  return (
    <section className="py-16 px-5 bg-gray-100">
      <div className="max-w-[1200px] mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">
          Some love from our users
        </h2>

        <div className="grid gap-5 grid-cols-[repeat(auto-fit,minmax(250px,1fr))]">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white p-6 rounded-xl shadow-sm transition-shadow transition-transform hover:shadow-lg hover:-translate-y-1"
            >
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs text-gray-500">{review.time}</span>
                <div className="flex gap-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <span key={i} className="text-red-600 text-sm">
                      ❤
                    </span>
                  ))}
                </div>
              </div>
              <p className="text-sm text-gray-800 leading-relaxed mb-4">{review.text}</p>
              <p className="text-xs text-gray-600">{review.item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
