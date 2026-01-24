"use client"

import { AuthenticatedHeader } from "@/components/authenticated-header"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Star, MapPin, MessageSquare, Heart, Calendar, Loader2, ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { itemAPI, reviewAPI, getUploadUrl } from "@/lib/api"
import { useAuth } from "@/context/AuthContext"
import { toast } from "sonner"

interface Review {
  id: string;
  rating: number;
  comment: string;
  createdAt: string;
  reviewer: {
    id: string;
    firstName: string;
    lastName: string;
    profilePicture?: string;
  };
}

export default function ItemDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const { user, isAuthenticated } = useAuth()
  const id = params.id as string

  const [item, setItem] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [reviews, setReviews] = useState<Review[]>([])
  const [reviewsLoading, setReviewsLoading] = useState(true)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [isFavorite, setIsFavorite] = useState(false)

  // Review submission state
  const [showReviewForm, setShowReviewForm] = useState(false)
  const [newRating, setNewRating] = useState(0)
  const [newComment, setNewComment] = useState("")
  const [submittingReview, setSubmittingReview] = useState(false)

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const response = await itemAPI.getItemById(id) as any
        if (response.success) {
          setItem(response.data?.item)
        }
      } catch (error) {
        console.error("Failed to fetch item:", error)
      } finally {
        setLoading(false)
      }
    }

    const fetchReviews = async () => {
      try {
        const response = await reviewAPI.getItemReviews(id) as any
        if (response.success) {
          setReviews(response.data?.reviews || [])
        }
      } catch (error) {
        console.error("Failed to fetch reviews:", error)
      } finally {
        setReviewsLoading(false)
      }
    }

    if (id) {
      fetchItem()
      fetchReviews()
    }
  }, [id])

  const handleSubmitReview = async () => {
    if (!isAuthenticated) {
      toast.error("Please log in to submit a review")
      router.push("/login")
      return
    }

    if (newRating === 0) {
      toast.error("Please select a rating")
      return
    }

    setSubmittingReview(true)
    try {
      const response = await reviewAPI.createItemReview({
        itemId: id,
        rating: newRating,
        comment: newComment
      }) as any

      if (response.success) {
        toast.success("Review submitted successfully!")
        setShowReviewForm(false)
        setNewRating(0)
        setNewComment("")
        // Refresh reviews
        const reviewsResponse = await reviewAPI.getItemReviews(id) as any
        if (reviewsResponse.success) {
          setReviews(reviewsResponse.data?.reviews || [])
        }
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to submit review")
    } finally {
      setSubmittingReview(false)
    }
  }

  const nextImage = () => {
    if (item?.photos?.length > 1) {
      setSelectedImageIndex((prev) => (prev + 1) % item.photos.length)
    }
  }

  const prevImage = () => {
    if (item?.photos?.length > 1) {
      setSelectedImageIndex((prev) => (prev - 1 + item.photos.length) % item.photos.length)
    }
  }

  if (loading) {
    return (
      <>
        {isAuthenticated ? <AuthenticatedHeader /> : <Header />}
        <div className="min-h-screen flex items-center justify-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
      </>
    )
  }

  if (!item) {
    return (
      <>
        {isAuthenticated ? <AuthenticatedHeader /> : <Header />}
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold">Item not found</h2>
            <Button asChild className="mt-4">
              <Link href="/marketplace">Back to Marketplace</Link>
            </Button>
          </div>
        </div>
      </>
    )
  }

  const images = (item?.photos && Array.isArray(item.photos) && item.photos.length > 0) ? item.photos.map((p: any) => getUploadUrl(p.url)) : ["/placeholder.svg"]
  const itemTitle = item.title
  const categoryName = item.category?.name || "General"
  const dailyPrice = item.dailyPrice
  const description = item.description
  const ownerName = item.owner ? `${item.owner.firstName} ${item.owner.lastName}` : "Owner"
  const ownerAvatar = getUploadUrl(item.owner?.profilePicture) || "/user-placeholder.png"
  const location = [item.city, item.wilaya].filter(Boolean).join(", ") || "Algeria"
  const rating = item.ratingAverage || 0
  const reviewCount = item.totalReviews || reviews.length

  const isOwner = user?.id === item.owner?.id

  return (
    <>
      {isAuthenticated ? <AuthenticatedHeader /> : <Header />}
      <main className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <Link href="/marketplace" className="hover:text-primary transition-colors">Marketplace</Link>
            <span>/</span>
            <Link href={`/marketplace?categoryId=${item.categoryId}`} className="hover:text-primary transition-colors">{categoryName}</Link>
            <span>/</span>
            <span className="text-foreground">{itemTitle}</span>
          </nav>

          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="relative aspect-square rounded-lg overflow-hidden bg-muted group">
                <Image
                  src={images[selectedImageIndex]}
                  alt={itemTitle}
                  fill
                  className="object-cover"
                />

                {/* Navigation arrows */}
                {images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 hover:bg-white shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 hover:bg-white shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}

                {/* Favorite button */}
                <Button
                  size="icon"
                  variant="secondary"
                  className={`absolute top-4 right-4 rounded-full ${isFavorite ? 'bg-red-100 text-red-500' : 'bg-white/90 hover:bg-white'}`}
                  onClick={() => setIsFavorite(!isFavorite)}
                >
                  <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
                </Button>

                {/* Image counter */}
                {images.length > 1 && (
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 text-white px-3 py-1 rounded-full text-sm">
                    {selectedImageIndex + 1} / {images.length}
                  </div>
                )}
              </div>

              {/* Thumbnail gallery */}
              {images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {images.map((img: string, idx: number) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImageIndex(idx)}
                      className={`relative aspect-square rounded-lg overflow-hidden bg-muted border-2 transition-colors ${
                        selectedImageIndex === idx ? 'border-primary' : 'border-transparent hover:border-primary/50'
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`${itemTitle} view ${idx + 1}`}
                        fill
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Item Info and Booking */}
            <div className="space-y-6">
              <div>
                <div className="flex gap-2 mb-4">
                  <Badge variant="secondary">{categoryName}</Badge>
                  {item.condition && (
                    <Badge variant="outline">{item.condition}</Badge>
                  )}
                </div>
                <h1 className="text-3xl font-bold mb-2">{itemTitle}</h1>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                    <span className="font-medium text-foreground">{(typeof rating === 'number' ? rating : parseFloat(rating) || 0).toFixed(1)}</span>
                    <span>({reviewCount} reviews)</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    <span>{location}</span>
                  </div>
                </div>
              </div>

              {/* Owner Info */}
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={ownerAvatar} alt={ownerName} />
                        <AvatarFallback>{ownerName[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{ownerName}</h3>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                          <span>
                            {item.owner?.averageRating != null
                              ? (typeof item.owner.averageRating === 'number'
                                  ? item.owner.averageRating.toFixed(1)
                                  : typeof item.owner.averageRating === 'string'
                                    ? Number(item.owner.averageRating).toFixed(1)
                                    : "New")
                              : "New"} rating
                          </span>
                        </div>
                      </div>
                    </div>
                    {!isOwner && (
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/chat?userId=${item.owner?.id}`}>
                          <MessageSquare className="h-4 w-4 mr-2" />
                          Contact
                        </Link>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Pricing and Booking */}
              <Card className="border-2 border-primary/20">
                <CardContent className="p-6">
                  <div className="flex items-baseline justify-between mb-4">
                    <div>
                      <span className="text-3xl font-bold text-primary">{dailyPrice} DZD</span>
                      <span className="text-muted-foreground ml-2">per day</span>
                    </div>
                    {item.isAvailable && (
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Available Now</Badge>
                    )}
                  </div>

                  {/* Discount info */}
                  <div className="bg-muted/50 rounded-lg p-3 mb-4 text-sm">
                    <p className="font-medium mb-1">💰 Multi-day discounts:</p>
                    <ul className="text-muted-foreground space-y-1">
                      <li>• 7+ days: <span className="text-green-600 font-medium">10% off</span></li>
                      <li>• 30+ days: <span className="text-green-600 font-medium">20% off</span></li>
                    </ul>
                  </div>

                  {item.depositAmount > 0 && (
                    <p className="text-sm text-muted-foreground mb-4">
                      Security deposit: <span className="font-medium">{item.depositAmount} DZD</span>
                    </p>
                  )}

                  <div className="space-y-3">
                    {!isOwner ? (
                      <Button className="w-full" size="lg" asChild>
                        <Link href={`/book/${item.id}`}>
                          <Calendar className="mr-2 h-4 w-4" />
                          Book Now
                        </Link>
                      </Button>
                    ) : (
                      <Button className="w-full" size="lg" variant="outline" asChild>
                        <Link href={`/user-dashboard/my-items`}>
                          Manage This Item
                        </Link>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Description */}
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-xl font-bold mb-4">Description</h2>
                  <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">{description}</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Reviews Section */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Reviews ({reviewCount})</h2>
              {isAuthenticated && !isOwner && (
                <Button
                  variant={showReviewForm ? "outline" : "default"}
                  onClick={() => setShowReviewForm(!showReviewForm)}
                >
                  {showReviewForm ? "Cancel" : "Write a Review"}
                </Button>
              )}
            </div>

            {/* Review Form */}
            {showReviewForm && (
              <Card className="mb-6">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4">Write Your Review</h3>

                  {/* Star Rating */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium mb-2">Your Rating</label>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewRating(star)}
                          className="p-1 hover:scale-110 transition-transform"
                        >
                          <Star
                            className={`h-8 w-8 ${
                              star <= newRating
                                ? 'fill-yellow-500 text-yellow-500'
                                : 'text-muted-foreground hover:text-yellow-400'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Comment */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium mb-2">Your Review (optional)</label>
                    <Textarea
                      placeholder="Share your experience with this item..."
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      rows={4}
                    />
                  </div>

                  <Button
                    onClick={handleSubmitReview}
                    disabled={submittingReview || newRating === 0}
                  >
                    {submittingReview ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      "Submit Review"
                    )}
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Reviews List */}
            {reviewsLoading ? (
              <div className="flex justify-center py-8">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : reviews.length > 0 ? (
              <div className="space-y-4">
                {reviews.map((review) => (
                  <Card key={review.id}>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={review.reviewer?.profilePicture} />
                          <AvatarFallback>
                            {review.reviewer?.firstName?.[0]}{review.reviewer?.lastName?.[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <h4 className="font-semibold">
                                {review.reviewer?.firstName} {review.reviewer?.lastName}
                              </h4>
                              <div className="flex items-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`h-4 w-4 ${
                                      i < review.rating
                                        ? 'fill-yellow-500 text-yellow-500'
                                        : 'text-muted'
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>
                            <span className="text-sm text-muted-foreground">
                              {new Date(review.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                          {review.comment && (
                            <p className="text-muted-foreground">{review.comment}</p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="p-8 text-center">
                  <Star className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-medium mb-2">No reviews yet</h3>
                  <p className="text-muted-foreground">Be the first to review this item!</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
