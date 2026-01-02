"use client";

import { Check, BadgeCheck, Euro, Bike, Handshake, Leaf } from "lucide-react";
import type { ReactNode } from "react";

interface Feature {
  icon: ReactNode;
  title: string;
  description: string;
}

export default function Features() {
  const features: Feature[] = [
    {
      icon: <Check className="w-8 h-8" strokeWidth={2.5} />,
      title: "Everything is guaranteed",
      description:
        "A protection for both the person who rents and the person who rents out.",
    },
    {
      icon: <BadgeCheck className="w-8 h-8" strokeWidth={2.5} />,
      title: "Everyone is verified",
      description: "Dz_RentIT is safe. Everyone is verified.",
    },
    {
      icon: <Euro className="w-8 h-8" strokeWidth={2.5} />,
      title: "Cheaper than buying",
      description:
        "It is often 60% cheaper to rent through Dz_RentIT than a company.",
    },
    {
      icon: <Bike className="w-8 h-8" strokeWidth={2.5} />,
      title: "Rent in your area",
      description:
        "You can usually rent something closer to you than the nearest store.",
    },
    {
      icon: <Handshake className="w-8 h-8" strokeWidth={2.5} />,
      title: "Hours that suit you",
      description:
        "Before and after work and weekends work best—just as it should be.",
    },
    {
      icon: <Leaf className="w-8 h-8" strokeWidth={2.5} />,
      title: "Good for the Environment",
      description: "The more things gets used—the better.",
    },
  ];

  return (
    <section className="py-20 px-5 bg-white">
      <div className="max-w-[1200px] mx-auto grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-y-16 gap-x-10">
        {features.map((feature, idx) => (
          <div key={idx} className="text-center">
            <div
              className="w-[120px] h-[120px] rounded-full mx-auto mb-6
                flex items-center justify-center
                bg-gradient-to-br from-purple-600 via-purple-700 to-purple-800
                shadow-[0_8px_25px_rgba(124,58,237,0.3)]
                border-4 border-purple-800"
            >
              <span className="text-white flex items-center justify-center text-4xl">
                {feature.icon}
              </span>
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-3">{feature.title}</h3>
            <p className="text-sm text-gray-600 leading-relaxed max-w-[280px] mx-auto">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
