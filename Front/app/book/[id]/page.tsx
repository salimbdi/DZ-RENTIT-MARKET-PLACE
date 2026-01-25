"use client"

import { AuthenticatedHeader } from "@/components/authenticated-header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { CalendarIcon, Shield, CreditCard, Wallet, CheckCircle2, Clock, MapPin } from "lucide-react"
import Image from "next/image"
import { useState, useEffect } from "react"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import { useParams, useRouter } from "next/navigation"
import { itemAPI, reservationAPI } from "@/lib/api"
import { toast } from "sonner"
import { Loader2 } from "lucide-react"
import { useAuth } from "@/context/AuthContext"

export default function BookingPage() {
  const params = useParams()
  const router = useRouter()
  const { user, isAuthenticated } = useAuth()
  const id = params.id as string

  const [startDate, setStartDate] = useState<Date>()
  const [endDate, setEndDate] = useState<Date>()
  const [paymentMethod, setPaymentMethod] = useState("hand") // Default to hand payment as per "Changement de Cap"
  const [step, setStep] = useState(1)
  const [item, setItem] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [unavailableDates, setUnavailableDates] = useState<Date[]>([])

  useEffect(() => {
    // Redirect to login if not authenticated
    if (!isAuthenticated) {
      toast.error("Please log in to make a reservation")
      router.push("/login")
      return
    }

    const fetchItem = async () => {
      try {
        const response = await itemAPI.getItemById(id) as any
        if (response.success) {
          setItem(response.data?.item)
        }
      } catch (error) {
        console.error("Failed to fetch item:", error)
        toast.error("Failed to load item details")
      } finally {
        setLoading(false)
      }
    }

    const fetchAvailability = async () => {
      try {
        const response = await itemAPI.getItemAvailability(id) as any
        if (response.success) {
          const calendar = response.data?.availabilityCalendar || []
          // Extract dates that are reserved or blocked
          const blocked = calendar
            .filter((entry: any) =>
              entry.status === 'reserved' ||
              entry.status === 'blocked_by_owner' ||
              entry.status === 'pending_approval'
            )
            .map((entry: any) => new Date(entry.date))
          setUnavailableDates(blocked)
        }
      } catch (error) {
        console.error("Failed to fetch availability:", error)
      }
    }

    if (id && isAuthenticated) {
      fetchItem()
      fetchAvailability()
    }
  }, [id, isAuthenticated, router])

  const calculateDays = () => {
    if (!startDate || !endDate) return 0
    const start = new Date(startDate)
    start.setHours(0, 0, 0, 0)
    const end = new Date(endDate)
    end.setHours(0, 0, 0, 0)

    const diffTime = end.getTime() - start.getTime()
    const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24)) + 1
    return diffDays > 0 ? diffDays : 0
  }

  const days = calculateDays()
  const subtotal = days * (item?.dailyPrice || 0)

  let discount = 0
  let discountPercent = 0
  if (days >= 30) {
    discountPercent = 20
    discount = subtotal * 0.2
  } else if (days >= 7) {
    discountPercent = 10
    discount = subtotal * 0.1
  }

  const total = subtotal - discount

  const handleBooking = async () => {
    if (!startDate || !endDate) {
      toast.error("Please select start and end dates")
      return
    }

    // Check if any date in the selected range is unavailable
    const start = new Date(startDate)
    const end = new Date(endDate)
    start.setHours(0, 0, 0, 0)
    end.setHours(0, 0, 0, 0)

    // Validate dates
    if (end <= start) {
      toast.error("End date must be after start date")
      return
    }

    const currentDate = new Date(start)
    while (currentDate <= end) {
      const isUnavailable = unavailableDates.some(unavailableDate => {
        const d = new Date(unavailableDate)
        d.setHours(0, 0, 0, 0)
        return d.getTime() === currentDate.getTime()
      })

      if (isUnavailable) {
        toast.error("The date is not available. Please select different dates.")
        return
      }

      currentDate.setDate(currentDate.getDate() + 1)
    }

    setSubmitting(true)
    try {
      const response = await reservationAPI.createReservation({
        itemId: id,
        startDate: format(startDate, 'yyyy-MM-dd'),
        endDate: format(endDate, 'yyyy-MM-dd'),
        notes: "Requested via web platform"
      }) as any

      if (response.success) {
        setStep(3)
        toast.success("Reservation request sent successfully! The owner will be notified.")
      } else {
        toast.error(response.message || "Failed to create reservation")
      }
    } catch (error: any) {
      console.error("Booking error:", error)

      // Handle network errors
      if (error.code === 'ECONNREFUSED' || error.message === 'Network Error' || !error.response) {
        toast.error("Cannot connect to server. Please check if the backend server is running.")
        return
      }

      // Handle authentication errors
      if (error.response?.status === 401) {
        toast.error("Please log in to make a reservation")
        router.push("/login")
        return
      }

      // Handle other errors
      const errorMessage = error.response?.data?.message || error.message || "Failed to create reservation"
      toast.error(errorMessage)
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    )
  }

  if (step === 3) {
    return (
      <>
        <AuthenticatedHeader />
        <main className="min-h-screen bg-background flex items-center justify-center p-4">
          <Card className="max-w-md w-full text-center">
            <CardContent className="pt-12 pb-8">
              <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 className="h-8 w-8 text-green-600" />
              </div>
              <h1 className="text-2xl font-bold mb-2">Booking Confirmed!</h1>
              <p className="text-muted-foreground mb-6">
                Your rental request has been sent to {item.owner?.firstName} {item.owner?.lastName}. You'll receive a confirmation once they accept.
              </p>
              <div className="space-y-3">
                <Button className="w-full" asChild>
                  <a href="/user-dashboard/rentals">View My Rentals</a>
                </Button>
                <Button variant="outline" className="w-full bg-transparent" asChild>
                  <a href="/marketplace">Continue Browsing</a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <AuthenticatedHeader />
      <main className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">Complete Your Booking</h1>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Booking Form */}
              <div className="lg:col-span-2 space-y-6">
                {/* Date Selection */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CalendarIcon className="h-5 w-5" />
                      Select Rental Period
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Start Date</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant="outline"
                              className="w-full justify-start text-left font-normal bg-transparent"
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {startDate ? format(startDate, "PPP") : "Pick a date"}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={startDate}
                              onSelect={setStartDate}
                              disabled={(date) => {
                                // Disable past dates
                                const today = new Date()
                                today.setHours(0, 0, 0, 0)
                                if (date < today) return true

                                // Disable unavailable dates
                                return unavailableDates.some(unavailableDate => {
                                  const d1 = new Date(date)
                                  const d2 = new Date(unavailableDate)
                                  d1.setHours(0, 0, 0, 0)
                                  d2.setHours(0, 0, 0, 0)
                                  return d1.getTime() === d2.getTime()
                                })
                              }}
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                      </div>

                      <div className="space-y-2">
                        <Label>End Date</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant="outline"
                              className="w-full justify-start text-left font-normal bg-transparent"
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {endDate ? format(endDate, "PPP") : "Pick a date"}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={endDate}
                              onSelect={setEndDate}
                              disabled={(date) => {
                                // Must select start date first
                                if (!startDate) return true

                                // End date must be after start date
                                if (date <= startDate) return true

                                // Disable unavailable dates
                                return unavailableDates.some(unavailableDate => {
                                  const d1 = new Date(date)
                                  const d2 = new Date(unavailableDate)
                                  d1.setHours(0, 0, 0, 0)
                                  d2.setHours(0, 0, 0, 0)
                                  return d1.getTime() === d2.getTime()
                                })
                              }}
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                      </div>
                    </div>

                    {startDate && endDate && (
                      <div className="flex items-center gap-2 p-3 bg-primary/5 rounded-lg text-sm">
                        <Clock className="h-4 w-4 text-primary" />
                        <span>
                          Rental period:{" "}
                          <strong>
                            {days} day{days > 1 ? "s" : ""}
                          </strong>
                        </span>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Payment Method */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CreditCard className="h-5 w-5" />
                      Payment Method
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                      <div className="flex items-center space-x-3 border rounded-lg p-4 cursor-pointer hover:border-primary transition-colors">
                        <RadioGroupItem value="card" id="card" />
                        <Label htmlFor="card" className="flex-1 cursor-pointer flex items-center gap-3">
                          <CreditCard className="h-5 w-5" />
                          <div>
                            <p className="font-medium">Credit/Debit Card</p>
                            <p className="text-sm text-muted-foreground">Pay with Visa, Mastercard, or Amex</p>
                          </div>
                        </Label>
                      </div>

                      <div className="flex items-center space-x-3 border rounded-lg p-4 cursor-pointer hover:border-primary transition-colors">
                        <RadioGroupItem value="wallet" id="wallet" />
                        <Label htmlFor="wallet" className="flex-1 cursor-pointer flex items-center gap-3">
                          <Wallet className="h-5 w-5" />
                          <div>
                            <p className="font-medium">Digital Wallet</p>
                            <p className="text-sm text-muted-foreground">CIB, BaridiMob, or other e-wallet</p>
                          </div>
                        </Label>
                      </div>
                    </RadioGroup>

                    {paymentMethod === "card" && (
                      <div className="space-y-4 pt-4 border-t">
                        <div className="space-y-2">
                          <Label htmlFor="cardNumber">Card Number</Label>
                          <Input id="cardNumber" placeholder="1234 5678 9012 3456" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="expiry">Expiry Date</Label>
                            <Input id="expiry" placeholder="MM/YY" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="cvv">CVV</Label>
                            <Input id="cvv" placeholder="123" type="password" maxLength={3} />
                          </div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Protection & Insurance */}
                <Card className="border-green-200 bg-green-50/50">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <Shield className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-semibold mb-1">Protection included</h3>
                        <p className="text-sm text-muted-foreground">
                          Your rental is protected by Dz-RentIT's guarantee. If anything goes wrong, we've got you
                          covered.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <Card className="sticky top-20">
                  <CardHeader>
                    <CardTitle>Order Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex gap-3">
                      <div className="relative w-20 h-20 rounded-lg overflow-hidden shrink-0 bg-muted">
                        <Image src={item?.photos?.[0]?.url || "/placeholder.svg"} alt={item?.title || "Item"} fill className="object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold line-clamp-2 text-sm">{item?.title}</h3>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                          <MapPin className="h-3 w-3" />
                          <span>{item?.city}, {item?.wilaya}</span>
                        </div>
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          {item?.dailyPrice || 0} DZD × {days || 0} day{days !== 1 ? "s" : ""}
                        </span>
                        <span className="font-medium">{subtotal} DZD</span>
                      </div>

                      {discount > 0 && (
                        <div className="flex justify-between text-green-600">
                          <span>Duration Discount ({discountPercent}%)</span>
                          <span>-{discount} DZD</span>
                        </div>
                      )}

                      {item?.depositAmount > 0 && (
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Caution (Informatif)</span>
                          <span className="font-medium">{item.depositAmount} DZD</span>
                        </div>
                      )}
                    </div>

                    <Separator />

                    <div className="flex justify-between text-lg font-bold">
                      <span>Total Price</span>
                      <span className="text-primary">{total} DZD</span>
                    </div>

                    <Button
                      className="w-full"
                      size="lg"
                      disabled={!startDate || !endDate || submitting}
                      onClick={handleBooking}
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        "Confirm Booking"
                      )}
                    </Button>

                    <p className="text-xs text-center text-muted-foreground">
                      By confirming, you agree to the rental terms and conditions
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
