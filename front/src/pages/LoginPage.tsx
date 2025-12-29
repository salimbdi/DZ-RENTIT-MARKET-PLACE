"use client"

import React, { useState, type FormEvent, type ChangeEvent } from "react"
import { useNavigate } from "react-router-dom"
import { Mail, Lock, Check } from "lucide-react"
import { useAuth } from "../contexts/AuthContext"
import GoogleAuthButton from "../components/GoogleAuth"

// 1. IMPORT YOUR LOGO FROM ASSETS
import logoImg from "../assets/logoo.png" 

interface FormErrors {
  email?: string
  password?: string
  general?: string
}

export default function LoginPage() {
  const [email, setEmail] = useState<string>("")
  const [password, setPassword] = useState<string>("")
  const [rememberMe, setRememberMe] = useState<boolean>(false)
  const [errors, setErrors] = useState<FormErrors>({})
  const [loading, setLoading] = useState<boolean>(false)

  const { login } = useAuth()
  const navigate = useNavigate()

  const validateForm = (): FormErrors => {
    const newErrors: FormErrors = {}
    if (!email) newErrors.email = "Email is required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = "Invalid email"
    if (!password) newErrors.password = "Password is required"
    else if (password.length < 6) newErrors.password = "Min 6 characters"
    return newErrors
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setErrors({})

    const newErrors = validateForm()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setLoading(true)
    try {
      const result = await login(email, password)
      if (result.success) {
        navigate("/dashboard")
      } else {
        setErrors({ general: result.message || "Login failed" })
      }
    } catch (error: any) {
      setErrors({ general: error.message || "An error occurred" })
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleSuccess = () => navigate("/dashboard")
  const handleGoogleError = (error: string) => setErrors({ general: error })

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4 relative"
      style={{ 
        backgroundImage: `url('/loginbackg.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-black opacity-40 z-0"></div>

      <div className="relative z-10 p-8 md:p-10 w-full max-w-md flex flex-col items-center">
        
        {/* LOGO SECTION - Now using the imported 'logoImg' variable */}
        <div className="flex flex-col items-center mb-8">
          <img 
            src={logoImg} 
            alt="Dz-RentIT Logo" 
            className="w-24 h-auto mb-4 object-contain" // Modify 'w-24' to change size
          />
          <div className="w-32 h-px bg-white/40 mb-6"></div>
          <h2 className="text-2xl font-bold text-white text-center">
            Nice to see you again !!
          </h2>
        </div>

        {errors.general && (
          <div className="bg-red-500/20 border border-red-500 text-red-100 text-xs px-4 py-2 rounded-full mb-4 w-full text-center">
            {errors.general}
          </div>
        )}

        <form onSubmit={handleSubmit} className="w-full space-y-5">
          <div className="relative">
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-600 z-10" />
              <input
                type="email"
                placeholder="Email or phone number"
                value={email}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                disabled={loading}
                className={`w-full pl-12 pr-4 py-3 bg-white rounded-full focus:ring-2 focus:ring-purple-500 outline-none transition-all text-gray-800 ${
                  errors.email ? "ring-2 ring-red-500" : ""
                }`}
              />
            </div>
            {errors.email && (
              <span className="text-red-300 text-[10px] font-bold uppercase ml-4 mt-1 block">
                {errors.email}
              </span>
            )}
          </div>

          <div className="relative">
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-600 z-10" />
              <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                disabled={loading}
                className={`w-full pl-12 pr-4 py-3 bg-white rounded-full focus:ring-2 focus:ring-purple-500 outline-none transition-all text-gray-800 ${
                  errors.password ? "ring-2 ring-red-500" : ""
                }`}
              />
            </div>
            {errors.password && (
              <span className="text-red-300 text-[10px] font-bold uppercase ml-4 mt-1 block">
                {errors.password}
              </span>
            )}
          </div>

          <div className="flex items-center justify-center gap-2">
            <div 
              className="flex items-center cursor-pointer select-none"
              onClick={() => !loading && setRememberMe(!rememberMe)}
            >
              <div className={`w-4 h-4 rounded border flex items-center justify-center transition-all mr-2 ${
                rememberMe ? 'bg-purple-600 border-purple-600' : 'bg-white border-gray-400'
              }`}>
                {rememberMe && <Check className="w-3 h-3 text-white" strokeWidth={4} />}
              </div>
              <span className="text-white text-sm">Remember me!</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-700 text-white font-bold py-3 rounded-full shadow-lg hover:bg-purple-800 transition-all active:scale-[0.98] disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="mt-6 w-full flex flex-col items-center">
          <div className="flex items-center w-full mb-4">
            <div className="flex-grow border-t border-white/20"></div>
            <span className="px-3 text-white/50 text-[10px] uppercase tracking-widest">Or</span>
            <div className="flex-grow border-t border-white/20"></div>
          </div>
          
          <GoogleAuthButton onSuccess={handleGoogleSuccess} onError={handleGoogleError} />
        </div>

        <p className="text-white text-xs mt-8 text-center">
          Don't have an account?{" "}
          <button
            onClick={() => navigate("/signup")}
            className="font-bold cursor-pointer underline hover:text-purple-200 transition-colors"
          >
            SIGN UP HERE
          </button>
        </p>
      </div>
    </div>
  )
}
