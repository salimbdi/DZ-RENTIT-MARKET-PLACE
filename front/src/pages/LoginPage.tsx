"use client"

import { useState, type FormEvent, type ChangeEvent } from "react"
import { User, Lock } from "lucide-react"
import styles from "../styles/login.module.css"
import { useAuth } from "../contexts/AuthContext"
import GoogleAuthButton from "../Components/GoogleAuth"

interface LoginPageProps {
  onNavigate: (page: string) => void
}

interface FormErrors {
  email?: string
  password?: string
  general?: string
}

export default function LoginPage({ onNavigate }: LoginPageProps) {
  const [email, setEmail] = useState<string>("")
  const [password, setPassword] = useState<string>("")
  const [rememberMe, setRememberMe] = useState<boolean>(false)
  const [errors, setErrors] = useState<FormErrors>({})
  const [loading, setLoading] = useState<boolean>(false)
  
  const { login } = useAuth()

  const validateForm = (): FormErrors => {
    const newErrors: FormErrors = {}
    if (!email) newErrors.email = "Email is required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = "Invalid email"
    if (!password) newErrors.password = "Password is required"
    else if (password.length < 6) newErrors.password = "Password must be at least 6 characters"
    return newErrors
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    
    // Clear previous errors
    setErrors({})
    
    // Validate
    const newErrors = validateForm()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    // Call backend
    setLoading(true)
    try {
      const result = await login(email, password)
      
      if (result.success) {
        // Success! Navigate to dashboard
        onNavigate("dashboard")
      } else {
        // Show error
        setErrors({ general: result.message || "Login failed" })
      }
    } catch (error: any) {
      setErrors({ general: error.message || "An error occurred" })
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleSuccess = () => {
    onNavigate("dashboard")
  }

  const handleGoogleError = (error: string) => {
    setErrors({ general: error })
  }

  return (
    <div className={styles.page}>
      <div className={styles.background}>
        <img src="/loginbackg.jpg" alt="" className={styles.bgImage} />
      </div>

      <div className={styles.content}>
        <div className={styles.logoContainer}>
          <img src="/logo o.svg" alt="Dz-RentIT" className={styles.logoSvg} />
        </div>

        <h1 className={styles.title}>Nice to see you again !!</h1>
        <div className={styles.divider}></div>

        {/* Show general errors */}
        {errors.general && (
          <div style={{ color: 'red', marginBottom: '1rem', textAlign: 'center' }}>
            {errors.general}
          </div>
        )}

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Email</label>
            <div className={styles.inputWrapper}>
              <User className={styles.inputIcon} size={20} />
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
                disabled={loading}
              />
            </div>
            {errors.email && <span className={styles.errorText}>{errors.email}</span>}
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Password</label>
            <div className={styles.inputWrapper}>
              <Lock className={styles.inputIcon} size={20} />
              <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                className={`${styles.input} ${errors.password ? styles.inputError : ""}`}
                disabled={loading}
              />
            </div>
            {errors.password && <span className={styles.errorText}>{errors.password}</span>}
          </div>

          <div className={styles.rememberMe}>
            <input
              type="checkbox"
              id="remember"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className={styles.checkbox}
              disabled={loading}
            />
            <label htmlFor="remember" className={styles.rememberLabel}>
              Remember me!
            </label>
          </div>

          <button type="submit" className={styles.submitBtn} disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Google OAuth */}
        <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'center' }}>
          <GoogleAuthButton 
            onSuccess={handleGoogleSuccess}
            onError={handleGoogleError}
          />
        </div>

        <p className={styles.footer}>
          Don't have an account?{" "}
          <a href="#" onClick={() => onNavigate("signup")} className={styles.footerLink}>
            SIGN UP HERE
          </a>
        </p>
      </div>
    </div>
  )
}