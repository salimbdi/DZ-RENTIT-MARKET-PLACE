'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Logo } from '@/components/logo'
import { Mail, Lock, Loader2 } from 'lucide-react'
import { Checkbox } from '@/components/ui/checkbox'
import { useAuth } from '@/context/AuthContext'
import { toast } from 'sonner'

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  })
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const { login } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      await login(formData.email, formData.password)
      toast.success('Login successful!')
      router.push('/user-dashboard')
      router.refresh()
    } catch (error: any) {
      console.error('Login error:', error)
      toast.error(error.message || 'Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  return (
    <div className="min-h-screen relative flex flex-col">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img src="/login-bg.png" alt="Login Background" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center flex-1 px-4 py-12">
        <div className="max-w-md w-full space-y-8 text-center text-white">
          <div className="flex justify-center">
            <Logo className="brightness-0 invert scale-125" />
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold">Nice to see you again !!</h1>
            <div className="w-24 h-1 bg-white mx-auto opacity-50" />
          </div>

          <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 shadow-2xl text-left">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">Email</label>
                <div className="relative">
                  <div className="absolute left-3 top-3 h-5 w-5 bg-white/20 rounded-full flex items-center justify-center">
                    <Mail className="h-3 w-3 text-white" />
                  </div>
                  <Input
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    type="email"
                    required
                    className="pl-10 h-12 rounded-xl bg-white text-foreground border-none shadow-inner"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Password</label>
                <div className="relative">
                  <div className="absolute left-3 top-3 h-5 w-5 bg-white/20 rounded-full flex items-center justify-center">
                    <Lock className="h-3 w-3 text-white" />
                  </div>
                  <Input
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter password"
                    type="password"
                    required
                    className="pl-10 h-12 rounded-xl bg-white text-foreground border-none shadow-inner"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  name="rememberMe"
                  id="remember"
                  checked={formData.rememberMe}
                  onCheckedChange={(checked) => setFormData(prev => ({ ...prev, rememberMe: Boolean(checked) }))}
                  className="border-white data-[state=checked]:bg-white data-[state=checked]:text-primary"
                />
                <label htmlFor="remember" className="text-sm font-medium leading-none cursor-pointer">
                  Remember me!
                </label>
              </div>

              <Button 
                type="submit" 
                disabled={loading}
                className="w-full h-12 rounded-full bg-primary hover:bg-primary/90 text-lg font-semibold shadow-lg transition-transform active:scale-95 flex items-center justify-center"
              >
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {loading ? 'Signing in...' : 'Login'}
              </Button>
            </form>
          </div>

          <p className="text-sm">
            Don't have an account?{' '}
            <Link href="/signup" className="font-bold hover:underline">
              SIGN UP HERE
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}