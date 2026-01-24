import { Button } from "@/components/ui/button"

const categories = [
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
]

export function CategoryPills() {
  return (
    <div className="flex flex-wrap gap-2 py-8">
      {categories.map((category) => (
        <Button
          key={category}
          variant="outline"
          className="rounded-full border-primary/30 text-primary hover:bg-primary/5 px-6 bg-transparent"
        >
          {category}
        </Button>
      ))}
      <Button
        variant="outline"
        className="rounded-full border-primary/30 text-primary hover:bg-primary/5 px-6 bg-transparent"
      >
        Go to category overview
      </Button>
    </div>
  )
}
