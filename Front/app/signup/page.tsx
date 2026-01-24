'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Logo } from '@/components/logo'
import { User, Mail, Lock, Loader2, CheckCircle2, RotateCcw } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { toast } from 'sonner'

export default function SignUpPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phoneNumber: '',
  })
  const [loading, setLoading] = useState(false)
  const [isVerificationModalOpen, setIsVerificationModalOpen] = useState(false)
  const [verificationCode, setVerificationCode] = useState('')
  const [codeSubmitting, setCodeSubmitting] = useState(false)
  const [emailSent, setEmailSent] = useState(false)
  const router = useRouter()
  const { signup, verifyEmail, resendVerification } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match')
      return
    }

    setLoading(true)

    try {
      const result = await signup({
        email: formData.email,
        password: formData.password,
        firstName: formData.firstName,
        lastName: formData.lastName,
        phoneNumber: formData.phoneNumber
      })

      if (result.success) {
        // Show success message and open verification modal
        setEmailSent(true)
        setIsVerificationModalOpen(true)

        // Show toast with success message
        toast.success('Account created successfully! Please check your email for verification code.')
      } else {
        toast.error(result.message || 'Signup failed. Please try again.')
      }
    } catch (error: any) {
      console.error('Signup error:', error)
      toast.error(error.message || 'Signup failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyCode = async () => {
    if (!verificationCode.trim()) {
      toast.error('Please enter the verification code')
      return
    }

    setCodeSubmitting(true)

    try {
      await verifyEmail(formData.email, verificationCode)

      // Verification successful - redirect to marketplace
      toast.success('Email verified successfully! Welcome to DZ Rent IT!')
      setIsVerificationModalOpen(false)
      router.push('/marketplace')
    } catch (error: any) {
      console.error('Verification error:', error)
      toast.error(error.message || 'Verification failed. Please try again.')
    } finally {
      setCodeSubmitting(false)
    }
  }

  const handleResendCode = async () => {
    try {
      const result = await resendVerification(formData.email);

      if (result) {
        toast.success('Verification code resent successfully!')
      } else {
        toast.error('Failed to resend verification code.')
      }
    } catch (error: any) {
      console.error('Resend error:', error)
      toast.error(error.message || 'Failed to resend verification code.')
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, '').slice(0, 6); // Only allow numbers, max 6 digits
    setVerificationCode(value);
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left Side: Form */}
      <div className="flex flex-col justify-center px-8 py-12 md:px-16 lg:px-24 bg-background">
        <div className="max-w-md w-full mx-auto space-y-8">
          <Logo />

          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tight">Create Account</h1>
            <p className="text-muted-foreground">
              Welcome! Enter Your Details And Start Creating, Collecting And Renting Objects.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="relative">
                <User className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                <Input
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="First Name"
                  className="pl-10 h-12 rounded-full border-muted-foreground/20"
                  required
                />
              </div>
              <div className="relative">
                <User className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                <Input
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Last Name"
                  className="pl-10 h-12 rounded-full border-muted-foreground/20"
                  required
                />
              </div>
            </div>

            <div className="relative">
              <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <Input
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address"
                type="email"
                className="pl-10 h-12 rounded-full border-muted-foreground/20"
                required
                disabled={emailSent} // Disable after sending
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <Input
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
                type="password"
                className="pl-10 h-12 rounded-full border-muted-foreground/20"
                required
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <Input
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm Password"
                type="password"
                className="pl-10 h-12 rounded-full border-muted-foreground/20"
                required
              />
            </div>
            <div className="relative">
              <User className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <Input
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                placeholder="Phone Number (optional)"
                type="tel"
                className="pl-10 h-12 rounded-full border-muted-foreground/20"
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-12 rounded-full bg-primary hover:bg-primary/90 text-lg font-semibold flex items-center justify-center"
            >
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {loading ? 'Creating account...' : 'Create account'}
            </Button>
          </form>

          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-muted-foreground/20" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground font-medium">Or</span>
            </div>
          </div>

          <div className="space-y-3">
            <Button
              variant="outline"
              className="w-full h-12 rounded-full border-muted-foreground/20 hover:bg-muted/50 gap-3 bg-transparent"
            >
              <img src="/google-logo.png" alt="Google" className="h-5 w-5" />
              Sign up with Google
            </Button>
            <Button
              variant="outline"
              className="w-full h-12 rounded-full border-muted-foreground/20 hover:bg-muted/50 gap-3 bg-transparent"
            >
              <img src="/facebook-logo.png" alt="Facebook" className="h-5 w-5" />
              Sign up with Facebook
            </Button>
            <Button
              variant="outline"
              className="w-full h-12 rounded-full border-muted-foreground/20 hover:bg-muted/50 gap-3 bg-transparent"
            >
              <img src="/apple-logo-minimalist.png" alt="Apple" className="h-5 w-5" />
              Sign up with Apple
            </Button>
          </div>

          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link href="/login" className="font-bold text-foreground hover:underline">
              LOGIN HERE
            </Link>
          </p>
        </div>
      </div>

      {/* Right Side: Visual/Context */}
      <div className="hidden lg:block relative overflow-hidden bg-muted">
        <img
          src="/signup-bg.png"
          alt="Signup Background"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />

        {/* Category Overlays matching the design */}
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 flex gap-4 w-full px-8">
          <div className="bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg flex-1 text-center">
            <img src="/ps5.jpg" alt="Gaming" className="mx-auto mb-2" />
            <p className="text-sm font-bold">Gaming Consoles</p>
          </div>
          <div className="bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg flex-1 text-center">
            <img src="/modern-laptop-workspace.png" alt="Laptops" className="mx-auto mb-2" />
            <p className="text-sm font-bold">Laptop/Computers</p>
          </div>
          <div className="bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg flex-1 text-center">
            <img src="/treadmill.png" alt="Fitness" className="mx-auto mb-2" />
            <p className="text-sm font-bold">Fitness Equipment</p>
          </div>
        </div>
      </div>

      {/* Email Verification Modal */}
      <Dialog open={isVerificationModalOpen} onOpenChange={setIsVerificationModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-500" />
              Verify Your Email
            </DialogTitle>
          </DialogHeader>

          <div className="py-4">
            <p className="text-sm text-muted-foreground mb-4">
              We've sent a 6-digit verification code to <span className="font-medium">{formData.email}</span>.
              Please enter the code below to verify your account.
            </p>

            <div className="space-y-4">
              <div className="flex justify-center">
                <Input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={verificationCode}
                  onChange={handleCodeChange}
                  placeholder="Enter 6-digit code"
                  className="text-center text-lg tracking-widest w-full max-w-[200px]"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Button
                  onClick={handleVerifyCode}
                  disabled={codeSubmitting || verificationCode.length !== 6}
                  className="flex-1"
                >
                  {codeSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Confirm
                </Button>

                <Button
                  variant="outline"
                  onClick={handleResendCode}
                  disabled={loading}
                  className="flex-1"
                >
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Resend Code
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}