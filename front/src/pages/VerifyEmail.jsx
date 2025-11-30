"use client"

import { useState, useEffect } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext"
import styles from "./VerifyEmail.module.css"

export default function VerifyEmail() {
  const navigate = useNavigate()
  const location = useLocation()
  const { verifyEmail, resendCode } = useAuth()
  
  const [code, setCode] = useState("")
  const [email, setEmail] = useState(location.state?.email || "")
  const [loading, setLoading] = useState(false)
  const [resendLoading, setResendLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [countdown, setCountdown] = useState(0)

  useEffect(() => {
    if (!email) {
      navigate("/signup")
    }
  }, [email, navigate])

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [countdown])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    setSuccess("")

    if (!code || code.length !== 6) {
      setError("Please enter a valid 6-digit code")
      return
    }

    setLoading(true)
    const result = await verifyEmail(email, code)
    setLoading(false)

    if (result.success) {
      setSuccess("Email verified successfully! Redirecting...")
      setTimeout(() => navigate("/"), 2000)
    } else {
      setError(result.message || "Invalid verification code")
    }
  }

  const handleResend = async () => {
    setError("")
    setSuccess("")
    setResendLoading(true)

    const result = await resendCode(email)
    setResendLoading(false)

    if (result.success) {
      setSuccess("Verification code sent! Check your email.")
      setCountdown(60) // 60 seconds cooldown
    } else {
      setError(result.message || "Failed to resend code")
    }
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        <div className={styles.card}>
          <h1 className={styles.title}>Verify Your Email</h1>
          <p className={styles.subtitle}>
            We've sent a 6-digit verification code to <strong>{email}</strong>
          </p>

          {error && <div className={styles.error}>{error}</div>}
          {success && <div className={styles.success}>{success}</div>}

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formGroup}>
              <label htmlFor="code">Verification Code</label>
              <input
                type="text"
                id="code"
                name="code"
                placeholder="Enter 6-digit code"
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                maxLength={6}
                className={error ? styles.inputError : ""}
                disabled={loading}
              />
            </div>

            <button
              type="submit"
              className={styles.submitBtn}
              disabled={loading || code.length !== 6}
            >
              {loading ? "Verifying..." : "Verify Email"}
            </button>
          </form>

          <div className={styles.resendSection}>
            <p>Didn't receive the code?</p>
            <button
              onClick={handleResend}
              disabled={resendLoading || countdown > 0}
              className={styles.resendBtn}
            >
              {resendLoading
                ? "Sending..."
                : countdown > 0
                ? `Resend in ${countdown}s`
                : "Resend Code"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}