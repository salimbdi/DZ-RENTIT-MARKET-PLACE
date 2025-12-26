"use client"

import { useState, type FormEvent, type ChangeEvent } from "react"
import { useNavigate, Link } from "react-router-dom"
import { motion } from "framer-motion"
import { FaUser, FaEnvelope, FaLock, FaGoogle } from "react-icons/fa"
import { useAuth } from "../contexts/AuthContext"
import GoogleAuthButton from "../components/GoogleAuth"

import background from "../assets/CreateAccount.jpg"
import logoImg from "../assets/logoo.png"

interface FormErrors {
  firstName?: string
  lastName?: string
  email?: string
  password?: string
  confirmPassword?: string
  general?: string
}

// FIX: Define InputField OUTSIDE the main component to prevent focus loss
const InputField = ({ icon, name, placeholder, type, value, onChange, disabled, error }: any) => (
  <div className="flex flex-col items-center w-full">
    <div className="relative w-3/4">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-600 z-10">
        {icon}
      </span>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={`w-full bg-white rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 transition-all text-gray-800 text-sm placeholder:text-purple-600/40 shadow-inner
          ${error ? "ring-2 ring-red-500" : "focus:ring-purple-600"}`}
      />
    </div>
    <div className="h-4 flex justify-center">
      {error && <span className="text-red-300 text-[9px] font-bold uppercase">{error}</span>}
    </div>
  </div>
)

export default function SignupPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  })
  
  const [errors, setErrors] = useState<FormErrors>({})
  const [loading, setLoading] = useState(false)
  const [showVerification, setShowVerification] = useState(false)
  const [verificationCode, setVerificationCode] = useState("")

  const { signup } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleGoogleSuccess = () => navigate("/dashboard")
  const handleGoogleError = (error: string) => setErrors({ general: error })

 const handleSubmit = async (e: FormEvent) => {
  e.preventDefault();
  setErrors({});
  setLoading(true);

  if (formData.password !== formData.confirmPassword) {
    setErrors({ confirmPassword: "Passwords do not match" });
    setLoading(false);
    return;
  }

  try {
    const response = await signup({
      email: formData.email,
      password: formData.password,
      firstName: formData.firstName,
      lastName: formData.lastName,
    });

    if (response.success) {
      // Navigate to the route path, NOT the file
      navigate("/verify-email", { state: { email: formData.email } });
    } else {
      setErrors({ general: response.message });
    }
  } catch (err: any) {
    setErrors({ general: err.message || "Signup failed" });
  } finally {
    setLoading(false);
  }
};

  return (
    <div 
      className="min-h-screen w-full flex items-center justify-center bg-cover bg-center font-sans p-4 overflow-hidden relative"
      style={{ backgroundImage: `url(${background})` }}
    >
      <div className="absolute inset-0 bg-black opacity-30 z-0"></div>

      <div className="relative z-10 w-full max-w-7xl flex justify-center lg:justify-start items-center"> 
        
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          // REMOVED backdrop-blur-sm to fix the blurry box issue
          className="bg-white/1 p-6 rounded-3xl border border-white/20 w-full max-w-md mx-auto lg:mx-0 shadow-2xl"
        >
          <div className="flex flex-col items-center mb-4">
            <img src={logoImg} alt="Logo" className="w-28 h-auto mb-3 object-contain" />
            <h1 className="text-white text-3xl font-bold">Create Account</h1>
            <p className="text-gray-200 text-center text-xs mt-1 px-4 opacity-90">
              Welcome! Enter details to start renting.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-0.5">
            <InputField 
              icon={<FaUser size={13}/>} 
              name="firstName" 
              placeholder="First Name" 
              type="text" 
              value={formData.firstName} 
              onChange={handleChange}
              disabled={loading}
              error={errors.firstName} 
            />
            <InputField 
              icon={<FaUser size={13}/>} 
              name="lastName" 
              placeholder="Last Name" 
              type="text" 
              value={formData.lastName} 
              onChange={handleChange}
              disabled={loading}
              error={errors.lastName} 
            />
            <InputField 
              icon={<FaEnvelope size={13}/>} 
              name="email" 
              placeholder="Email" 
              type="email" 
              value={formData.email} 
              onChange={handleChange}
              disabled={loading}
              error={errors.email} 
            />
            <InputField 
              icon={<FaLock size={13}/>} 
              name="password" 
              placeholder="Password" 
              type="password" 
              value={formData.password} 
              onChange={handleChange}
              disabled={loading}
              error={errors.password} 
            />
            <InputField 
              icon={<FaLock size={13}/>} 
              name="confirmPassword" 
              placeholder="Confirm Password" 
              type="password" 
              value={formData.confirmPassword} 
              onChange={handleChange}
              disabled={loading}
              error={errors.confirmPassword} 
            />

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="w-3/4 mx-auto block bg-purple-700 hover:bg-purple-800 text-white font-bold py-2.5 rounded-full mt-3 transition-all shadow-lg disabled:opacity-50"
            >
              {loading ? "Creating..." : "Create account"}
            </motion.button>
          </form>

          <div className="flex items-center my-4">
            <div className="flex-grow border-t border-white/20"></div>
            <span className="mx-4 text-white/60 text-[10px] uppercase">Or</span>
            <div className="flex-grow border-t border-white/20"></div>
          </div>

          <div className="flex flex-col items-center">
             <div className="w-full max-w-[80%]">
                <GoogleAuthButton onSuccess={handleGoogleSuccess} onError={handleGoogleError} />
             </div>
          </div>

          <p className="text-center text-white text-xs mt-5">
            Already have an account?
            <Link to="/login" className="font-bold text-white ml-2 hover:underline">
              LOGIN HERE
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  )
}