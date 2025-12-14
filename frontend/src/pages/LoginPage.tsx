"use client"

import { useState, type FormEvent, type ChangeEvent } from "react"
import { User, Lock } from "lucide-react"
import styles from "../styles/login.module.css"

interface LoginPageProps {
  onNavigate: (page: string) => void
}

interface FormErrors {
  email?: string
  password?: string
}

export default function LoginPage({ onNavigate }: LoginPageProps) {
  const [email, setEmail] = useState<string>("")
  const [password, setPassword] = useState<string>("")
  const [rememberMe, setRememberMe] = useState<boolean>(false)
  const [errors, setErrors] = useState<FormErrors>({})

  const validateForm = (): FormErrors => {
    const newErrors: FormErrors = {}
    if (!email) newErrors.email = "Email is required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = "Invalid email"
    if (!password) newErrors.password = "Password is required"
    else if (password.length < 6) newErrors.password = "Password must be at least 6 characters"
    return newErrors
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
        <img src="/loginbackg.jpg" alt="" className={styles.bgImage} />
      </div>

      {/* Content overlay */}
      <div className={styles.content}>
        <div className={styles.logoContainer}>
          <img src="/logo o.svg" alt="Dz-RentIT" className={styles.logoSvg} />
        </div>

        {/* Welcome text */}
        <h1 className={styles.title}>Nice to see you again !!</h1>
        <div className={styles.divider}></div>

        {/* Form */}
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Login</label>
            <div className={styles.inputWrapper}>
              <User className={styles.inputIcon} size={20} />
              <input
                type="text"
                placeholder="Email or phone number"
                value={email}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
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
            />
            <label htmlFor="remember" className={styles.rememberLabel}>
              Remember me!
            </label>
          </div>

          <button type="submit" className={styles.submitBtn}>
            Login
          </button>
        </form>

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
