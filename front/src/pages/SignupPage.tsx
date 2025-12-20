"use client"

import { useState, type FormEvent, type ChangeEvent } from "react"
import { User, Mail, Lock } from "lucide-react"
import styles from "../styles/signup.module.css"
import { useAuth } from "../contexts/AuthContext"

interface SignupPageProps {
  onNavigate: (page: string) => void
}

interface FormData {
  firstName: string
  lastName: string
  email: string
  password: string
  confirmPassword: string
}

interface FormErrors {
  firstName?: string
  lastName?: string
  email?: string
  password?: string
  confirmPassword?: string
  general?: string
}

export default function SignupPage({ onNavigate }: SignupPageProps) {
  const [formData, setFormData] = useState<FormData>({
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
  
  const { signup, verifyEmail } = useAuth()

  // Handle input changes
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const validateForm = (): FormErrors => {
    const newErrors: FormErrors = {}
    if (!formData.firstName) newErrors.firstName = "First name is required"
    if (!formData.lastName) newErrors.lastName = "Last name is required"
    if (!formData.email) newErrors.email = "Email is required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Invalid email"
    if (!formData.password) newErrors.password = "Password is required"
    else if (formData.password.length < 6) newErrors.password = "Password must be at least 6 characters"
    if (!formData.confirmPassword) newErrors.confirmPassword = "Please confirm your password"
    else if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = "Passwords do not match"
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
      const response = await signup({
        email: formData.email,
        password: formData.password,
        firstName: formData.firstName,
        lastName: formData.lastName,
      })

      if (response.success) {
        // Show verification code input
        setShowVerification(true)
        alert("Signup successful! Check your email for verification code.")
      } else {
        setErrors({ general: response.message })
      }
    } catch (err: any) {
      setErrors({ general: err.message || "Signup failed" })
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyCode = async (e: FormEvent) => {
    e.preventDefault()
    
    if (!verificationCode || verificationCode.length !== 6) {
      setErrors({ general: "Please enter the 6-digit verification code" })
      return
    }

    setLoading(true)
    try {
      const result = await verifyEmail(formData.email, verificationCode)
      
      if (result.success) {
        alert("Email verified successfully!")
        onNavigate("dashboard")
      } else {
        setErrors({ general: result.message || "Verification failed" })
      }
    } catch (err: any) {
      setErrors({ general: err.message || "Verification failed" })
    } finally {
      setLoading(false)
    }
  }

  // If showing verification screen
  if (showVerification) {
    return (
      <div className={styles.page}>
        <div className={styles.background}>
          <img src="/signupbackg.jpg" alt="" className={styles.bgImage} />
        </div>
        <div className={styles.content}>
          <div className={styles.logoContainer}>
            <img src="/logo o.svg" alt="Dz-RentIT" className={styles.logoSvg} />
          </div>
          <div className={styles.formSection}>
            <h1 className={styles.title}>Verify Your Email</h1>
            <p className={styles.subtitle}>
              We sent a 6-digit code to {formData.email}
            </p>
            
            {errors.general && (
              <div style={{ color: 'red', marginBottom: '1rem' }}>
                {errors.general}
              </div>
            )}
            
            <form onSubmit={handleVerifyCode} className={styles.form}>
              <div className={styles.formGroup}>
                <input
                  type="text"
                  placeholder="Enter 6-digit code"
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value)}
                  maxLength={6}
                  className={styles.input}
                  disabled={loading}
                />
              </div>
              <button type="submit" className={styles.submitBtn} disabled={loading}>
                {loading ? "Verifying..." : "Verify Email"}
              </button>
            </form>
          </div>
        </div>
      </div>
    )
  }

  // Regular signup form
  return (
    <div className={styles.page}>
      <div className={styles.background}>
        <img src="/signupbackg.jpg" alt="" className={styles.bgImage} />
      </div>

      <div className={styles.content}>
        <div className={styles.logoContainer}>
          <img src="/logo o.svg" alt="Dz-RentIT" className={styles.logoSvg} />
        </div>

        <div className={styles.mainArea}>
          <div className={styles.formSection}>
            <h1 className={styles.title}>Create Account</h1>
            <p className={styles.subtitle}>
              Welcome! Enter Your Details And Start<br />
              Creating, Collecting And<br />
              Renting Objects.
            </p>

            {errors.general && (
              <div style={{ color: 'red', marginBottom: '1rem' }}>
                {errors.general}
              </div>
            )}

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formGroup}>
                <div className={styles.inputWrapper}>
                  <User className={styles.inputIcon} size={16} />
                  <input
                    type="text"
                    name="firstName"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={handleChange}
                    className={`${styles.input} ${errors.firstName ? styles.inputError : ""}`}
                    disabled={loading}
                  />
                </div>
                {errors.firstName && <span className={styles.errorText}>{errors.firstName}</span>}
              </div>

              <div className={styles.formGroup}>
                <div className={styles.inputWrapper}>
                  <User className={styles.inputIcon} size={16} />
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleChange}
                    className={`${styles.input} ${errors.lastName ? styles.inputError : ""}`}
                    disabled={loading}
                  />
                </div>
                {errors.lastName && <span className={styles.errorText}>{errors.lastName}</span>}
              </div>

              <div className={styles.formGroup}>
                <div className={styles.inputWrapper}>
                  <Mail className={styles.inputIcon} size={16} />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
                    disabled={loading}
                  />
                </div>
                {errors.email && <span className={styles.errorText}>{errors.email}</span>}
              </div>

              <div className={styles.formGroup}>
                <div className={styles.inputWrapper}>
                  <Lock className={styles.inputIcon} size={16} />
                  <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    className={`${styles.input} ${errors.password ? styles.inputError : ""}`}
                    disabled={loading}
                  />
                </div>
                {errors.password && <span className={styles.errorText}>{errors.password}</span>}
              </div>

              <div className={styles.formGroup}>
                <div className={styles.inputWrapper}>
                  <Lock className={styles.inputIcon} size={16} />
                  <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm Password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={`${styles.input} ${errors.confirmPassword ? styles.inputError : ""}`}
                    disabled={loading}
                  />
                </div>
                {errors.confirmPassword && <span className={styles.errorText}>{errors.confirmPassword}</span>}
              </div>

              <button type="submit" className={styles.submitBtn} disabled={loading}>
                {loading ? "Creating account..." : "Create account"}
              </button>
            </form>

            <p className={styles.footer}>
              Already have an account?{" "}
              <a href="#" onClick={() => onNavigate("login")} className={styles.footerLink}>
                LOGIN HERE
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}