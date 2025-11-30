"use client"
import GoogleAuthButton from '../Components/GoogleAuth'
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext"
import styles from "./Login.module.css"

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [apiError, setApiError] = useState("")

  const validateForm = () => {
    const newErrors = {}
    if (!formData.email.trim()) newErrors.email = "Email is required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email"
    }
    if (!formData.password) newErrors.password = "Password is required"
    return newErrors
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
    setApiError("")
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setApiError("")
    const newErrors = validateForm()
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setLoading(true)
    const result = await login(formData.email, formData.password)
    setLoading(false)

    if (result.success) {
      // Save remember me preference
      if (formData.rememberMe) {
        localStorage.setItem("rememberMe", "true")
      }
      navigate("/")
    } else {
      // Check if email needs verification
      if (result.message?.includes("verify")) {
        setApiError(result.message + ". Please verify your email first.")
      } else {
        setApiError(result.message || "Invalid email or password")
      }
    }
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.headerSpacer}></div>
      
      <div className={styles.container}>
        {/* Left Side - Quote */}
        <div className={styles.leftSide}>
          <div className={styles.quoteCard}>
            <p className={styles.quote}>"Unlock a world of possibilities — rent anything, anytime."</p>
            <div className={styles.author}>
              <div className={styles.avatar}>EM</div>
              <div>
                <p className={styles.authorName}>Elon Musk</p>
                <p className={styles.authorRole}>Rent It - Communication Manager</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className={styles.rightSide}>
          <div className={styles.formContainer}>
            <div className={styles.tabs}>
              <button className={styles.tabActive}>Let's Get You Set Up!</button>
              <button className={styles.tab}>Continue Your Work</button>
            </div>

            <h1 className={styles.title}>Welcome back!</h1>
            <p className={styles.subtitle}>Enter your Credentials to access your account</p>

            {apiError && (
              <div style={{
                background: "#fee",
                color: "#c33",
                padding: "12px",
                borderRadius: "8px",
                marginBottom: "20px",
                textAlign: "center"
              }}>
                {apiError}
              </div>
            )}

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formGroup}>
                <label htmlFor="email">Email address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  className={errors.email ? styles.inputError : ""}
                  disabled={loading}
                />
                {errors.email && <span className={styles.error}>{errors.email}</span>}
              </div>

              <div className={styles.formGroup}>
                <div className={styles.passwordHeader}>
                  <label htmlFor="password">Password</label>
                  <Link to="#" className={styles.forgotLink}>
                    forgot password
                  </Link>
                </div>
                <input
                  type="password"
                  id="password"
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  className={errors.password ? styles.inputError : ""}
                  disabled={loading}
                />
                {errors.password && <span className={styles.error}>{errors.password}</span>}
              </div>

              <div className={styles.checkboxGroup}>
                <input
                  type="checkbox"
                  id="remember"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  disabled={loading}
                />
                <label htmlFor="remember">Remember for 10 days</label>
              </div>

              <button 
                type="submit" 
                className={styles.submitBtn}
                disabled={loading}
              >
                {loading ? "Logging in..." : "Login"}
              </button>
            </form>

            <div className={styles.divider}>Or</div>

            <div className={styles.socialButtons}>
  <div className={styles.googleButtonWrapper}>
    <GoogleAuthButton 
      onError={(error) => setApiError(error)}
    />
  </div>
              <button type="button" className={styles.socialBtn} disabled={loading}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.05 13.5c-.91 0-1.76.35-2.4.92-.64.57-1.04 1.34-1.1 2.17-.06.83.18 1.64.67 2.28.5.64 1.22 1.05 2.02 1.16.8.1 1.6-.05 2.3-.43.7-.39 1.24-1.03 1.55-1.76.31-.73.38-1.54.2-2.31-.18-.77-.63-1.44-1.25-1.92-.62-.48-1.4-.74-2.2-.74l.21.63z" />
                </svg>
                Sign in with Apple
              </button>
            </div>

            <p className={styles.signupLink}>
              Don't have an account? <Link to="/signup">Sign Up</Link>
            </p>

            <div className={styles.footerLogo}>
              <span className={styles.logoIcon}>⬆</span>
              <span>Rentit</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}