"use client"

import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import styles from "./Login.module.css"

export default function Login() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  })
  const [errors, setErrors] = useState({})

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
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validateForm()
    if (Object.keys(newErrors).length === 0) {
      console.log("Login submitted:", formData)
      alert("Login successful!")
      navigate("/")
    } else {
      setErrors(newErrors)
    }
  }

  return (
    <div className={styles.wrapper}>
      {/* Spacer header */}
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
                />
                <label htmlFor="remember">Remember for 10 days</label>
              </div>

              <button type="submit" className={styles.submitBtn}>
                Login
              </button>
            </form>

            <div className={styles.divider}>Or</div>

            <div className={styles.socialButtons}>
              <button className={styles.socialBtn}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                Sign in with Google
              </button>
              <button className={styles.socialBtn}>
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