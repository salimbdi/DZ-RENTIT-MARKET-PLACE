"use client"

import { useState, type FormEvent, type ChangeEvent } from "react"
import { User, Mail, Lock } from "lucide-react"
import styles from "../styles/signup.module.css"

interface SignupPageProps {
  onNavigate: (page: string) => void
}

interface FormData {
  username: string
  email: string
  password: string
  confirmPassword: string
}

interface FormErrors {
  username?: string
  email?: string
  password?: string
  confirmPassword?: string
}

export default function SignupPage({ onNavigate }: SignupPageProps) {
  const [formData, setFormData] = useState<FormData>({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  })
  const [errors, setErrors] = useState<FormErrors>({})

  const validateForm = (): FormErrors => {
    const newErrors: FormErrors = {}
    if (!formData.username) newErrors.username = "Username is required"
    if (!formData.email) newErrors.email = "Email is required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Invalid email"
    if (!formData.password) newErrors.password = "Password is required"
    else if (formData.password.length < 6) newErrors.password = "Password must be at least 6 characters"
    if (!formData.confirmPassword) newErrors.confirmPassword = "Please confirm your password"
    else if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = "Passwords do not match"
    return newErrors
  }

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const newErrors = validateForm()
    if (Object.keys(newErrors).length === 0) {
      onNavigate("dashboard")
    } else {
      setErrors(newErrors)
    }
  }

  return (
    <div className={styles.page}>
      {/* Full screen background */}
      <div className={styles.background}>
        <img src="/signupbackg.jpg" alt="" className={styles.bgImage} />
      </div>

      {/* Content overlay */}
      <div className={styles.content}>
        <div className={styles.logoContainer}>
          <img src="/logo o.svg" alt="Dz-RentIT" className={styles.logoSvg} />
        </div>

        {/* Main content area */}
        <div className={styles.mainArea}>
          {/* Left side - Form */}
          <div className={styles.formSection}>
            <h1 className={styles.title}>Create Account</h1>
            <p className={styles.subtitle}>
              Welcome! Enter Your Details And Start
              <br />
              Creating, Collecting And
              <br />
              Renting Objects.
            </p>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formGroup}>
                <div className={styles.inputWrapper}>
                  <User className={styles.inputIcon} size={16} />
                  <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    value={formData.username}
                    onChange={handleChange}
                    className={`${styles.input} ${errors.username ? styles.inputError : ""}`}
                  />
                </div>
                {errors.username && <span className={styles.errorText}>{errors.username}</span>}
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
                  />
                </div>
                {errors.confirmPassword && <span className={styles.errorText}>{errors.confirmPassword}</span>}
              </div>

              <button type="submit" className={styles.submitBtn}>
                Create account
              </button>
            </form>

            <div className={styles.divider}>
              <span className={styles.dividerText}>Or</span>
            </div>

            <div className={styles.socialButtons}>
              <button type="button" className={styles.socialBtn}>
                <svg viewBox="0 0 24 24" width="18" height="18">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                Sign up with Google
              </button>
              <button type="button" className={styles.socialBtn}>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="#1877F2">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                Sign up with Facebook
              </button>
              <button type="button" className={styles.socialBtn}>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="#000">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                Sign up with Apple
              </button>
            </div>

            <p className={styles.footer}>
              Already have an account?{" "}
              <a href="#" onClick={() => onNavigate("login")} className={styles.footerLink}>
                LOGIN HERE
              </a>
            </p>
          </div>

          {/* Right side - Category cards */}
          <div className={styles.categorySection}>
            <div className={styles.categoryCards}>
              <div className={styles.categoryCard}>
                <img src="/ps5-gaming-console-white.jpg" alt="Gaming Consoles" className={styles.categoryImg} />
                <p className={styles.categoryText}>Gaming Consoles</p>
              </div>
              <div className={styles.categoryCard}>
                <img src="/modern-laptop.png" alt="Laptop/Computers" className={styles.categoryImg} />
                <p className={styles.categoryText}>Laptop/Computers</p>
              </div>
              <div className={styles.categoryCard}>
                <img src="/treadmill-fitness-equipment.jpg" alt="Fitness Equipment" className={styles.categoryImg} />
                <p className={styles.categoryText}>
                  Fitness
                  <br />
                  Equipment
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
