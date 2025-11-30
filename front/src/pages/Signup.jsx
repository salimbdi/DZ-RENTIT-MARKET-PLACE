"use client"

import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext"
import GoogleAuthButton from '../Components/GoogleAuth'
import styles from "./Signup.module.css"

export default function Signup() {
  const navigate = useNavigate()
  const { signup } = useAuth()
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phoneNumber: "",
    agreeTerms: false,
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [apiError, setApiError] = useState("")

  const validateForm = () => {
    const newErrors = {}
    if (!formData.firstName.trim()) newErrors.firstName = "First name is required"
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required"
    if (!formData.email.trim()) newErrors.email = "Email is required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email"
    }
    if (!formData.password) newErrors.password = "Password is required"
    else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters"
    }
    if (!formData.agreeTerms) newErrors.agreeTerms = "You must agree to terms & policy"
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
    
    // Prepare data matching backend expectations
    const signupData = {
      email: formData.email,
      password: formData.password,
      firstName: formData.firstName,
      lastName: formData.lastName,
      phoneNumber: formData.phoneNumber || undefined,
    }

    const result = await signup(signupData)
    setLoading(false)

    if (result.success) {
      // Navigate to verification page with email
      navigate("/verify-email", { state: { email: formData.email } })
    } else {
      setApiError(result.message || "Signup failed. Please try again.")
    }
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.headerSpacer}></div>
      
      <div className={styles.container}>
        {/* Left Side - Image */}
        <div className={styles.leftSide}>
          <div className={styles.carousel}>
            <img
              src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=500&h=500&fit=crop"
              alt="Person with camera"
              className={styles.carouselImage}
            />
            <div className={styles.carouselDots}>
              <span className={styles.dot}></span>
              <span className={styles.dot}></span>
              <span className={`${styles.dot} ${styles.active}`}></span>
              <span className={styles.dot}></span>
              <span className={styles.dot}></span>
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

            <h1 className={styles.title}>Get Started Now</h1>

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
                <label htmlFor="firstName">First Name</label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  placeholder="Enter your first name"
                  value={formData.firstName}
                  onChange={handleChange}
                  className={errors.firstName ? styles.inputError : ""}
                  disabled={loading}
                />
                {errors.firstName && <span className={styles.error}>{errors.firstName}</span>}
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="lastName">Last Name</label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  placeholder="Enter your last name"
                  value={formData.lastName}
                  onChange={handleChange}
                  className={errors.lastName ? styles.inputError : ""}
                  disabled={loading}
                />
                {errors.lastName && <span className={styles.error}>{errors.lastName}</span>}
              </div>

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
                <label htmlFor="password">Password</label>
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

              <div className={styles.formGroup}>
                <label htmlFor="phoneNumber">Phone Number (Optional)</label>
                <input
                  type="tel"
                  id="phoneNumber"
                  name="phoneNumber"
                  placeholder="Enter your phone number"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>

              <div className={styles.checkboxGroup}>
                <input
                  type="checkbox"
                  id="terms"
                  name="agreeTerms"
                  checked={formData.agreeTerms}
                  onChange={handleChange}
                  disabled={loading}
                />
                <label htmlFor="terms">I agree to the terms & policy</label>
                {errors.agreeTerms && <span className={styles.error}>{errors.agreeTerms}</span>}
              </div>

              <button 
                type="submit" 
                className={styles.submitBtn}
                disabled={loading}
              >
                {loading ? "Creating Account..." : "Signup"}
              </button>
            </form>

            <div className={styles.divider}>Or</div>

            <div className={styles.socialButtons}>
              <div className={styles.googleButtonWrapper}>
                <GoogleAuthButton 
                  onSuccess={() => navigate('/')}
                  onError={(error) => setApiError(error)}
                />
              </div>
              <button type="button" className={styles.socialBtn} disabled={loading}>
                <img src="/apple-icon.svg" alt="Apple" />
                Sign in with Apple
              </button>
            </div>

            <p className={styles.loginLink}>
              Have an account? <Link to="/login">Sign In</Link>
            </p>

            <div className={styles.logo}>
              <span className={styles.logoIcon}>⬆</span>
              <span>Rentit</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}