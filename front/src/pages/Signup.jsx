"use client"

import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import styles from "./Signup.module.css"

export default function Signup() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    agreeTerms: false,
  })
  const [errors, setErrors] = useState({})

  const validateForm = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = "Name is required"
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
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validateForm()
    if (Object.keys(newErrors).length === 0) {
      console.log("Signup submitted:", formData)
      // Here you would typically send data to backend
      alert("Account created successfully!")
      navigate("/login")
    } else {
      setErrors(newErrors)
    }
  }

  return (
    <div className={styles.wrapper}>
      {/* Spacer لتجنب الـ header */}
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

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  className={errors.name ? styles.inputError : ""}
                />
                {errors.name && <span className={styles.error}>{errors.name}</span>}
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
                />
                {errors.password && <span className={styles.error}>{errors.password}</span>}
              </div>

              <div className={styles.checkboxGroup}>
                <input
                  type="checkbox"
                  id="terms"
                  name="agreeTerms"
                  checked={formData.agreeTerms}
                  onChange={handleChange}
                />
                <label htmlFor="terms">I agree to the terms & policy</label>
                {errors.agreeTerms && <span className={styles.error}>{errors.agreeTerms}</span>}
              </div>

              <button type="submit" className={styles.submitBtn}>
                Signup
              </button>
            </form>

            <div className={styles.divider}>Or</div>

            <div className={styles.socialButtons}>
              <button className={styles.socialBtn}>
                <img src="/google-icon.svg" alt="Google" />
                Sign in with Google
              </button>
              <button className={styles.socialBtn}>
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