import { Heart, Star } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface ItemCardProps {
  title: string
  price: string
  image: string
  rating: number
  isPopular?: boolean
  userImage: string
}

export function ItemCard({ title, price, image, rating, isPopular, userImage }: ItemCardProps) {
  return (
    <Card className="overflow-hidden border-none shadow-sm hover:shadow-md transition-shadow group">
      <CardContent className="p-0 relative">
        <div className="aspect-[4/3] bg-muted relative">
          <img src={image || "/placeholder.svg"} alt={title} className="object-cover w-full h-full" />
          <button className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-sm text-primary hover:text-primary/80">
            <Heart className="h-5 w-5" />
          </button>
          {isPopular && (
            <Badge className="absolute top-3 left-3 bg-primary text-white border-none uppercase text-[10px] font-bold px-2 py-0.5">
              Very Popular
            </Badge>
          )}
        </div>
        <div className="p-4 space-y-2">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`h-3 w-3 ${i < rating ? "fill-red-500 text-red-500" : "text-muted"}`} />
            ))}
          </div>
          <h3 className="font-medium text-sm line-clamp-2 leading-snug group-hover:text-primary transition-colors">
            {title}
          </h3>
          <div className="flex items-center justify-between pt-1">
            <p className="text-sm font-bold">
              DZD {price} <span className="font-normal text-muted-foreground">/day</span>
            </p>
            <Avatar className="h-6 w-6">
              <AvatarImage src={userImage || "/placeholder.svg"} />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
