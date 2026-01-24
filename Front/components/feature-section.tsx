import { CheckCircle2, ShieldCheck, Euro, MapPin, Clock, Leaf } from "lucide-react"

const features = [
  {
    icon: CheckCircle2,
    title: "Everything is guaranteed",
    description: "A protection for both the person who rents and the person who rents out.",
  },
  {
    icon: ShieldCheck,
    title: "Everyone is verified",
    description: "Dz_RentIT is safe. Everyone is verified.",
  },
  {
    icon: Euro,
    title: "Cheaper than buying",
    description: "It is often 60% cheaper to rent through Dz_RentIT than a company.",
  },
  {
    icon: MapPin,
    title: "Rent in your area",
    description: "You can usually rent something closer to you than the nearest store.",
  },
  {
    icon: Clock,
    title: "Hours that suit you",
    description: "Before and after work and weekends work best - just as it should be",
  },
  {
    icon: Leaf,
    title: "Good for the Environment",
    description: "The more things gets used - the better.",
  },
]

export function FeatureSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-12">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center text-center space-y-4">
              <div className="h-16 w-16 rounded-full bg-primary flex items-center justify-center text-white shadow-lg">
                <feature.icon className="h-8 w-8" />
              </div>
              <h3 className="font-bold text-xl">{feature.title}</h3>
              <p className="text-muted-foreground text-sm max-w-xs leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
