"use client";

import React, { useState, useEffect, type FormEvent } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function VerifyEmail() {
  const navigate = useNavigate();
  const location = useLocation();
  const { verifyEmail, resendCode } = useAuth();

  const [code, setCode] = useState("");
  const [email, setEmail] = useState(location.state?.email || "");
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [countdown, setCountdown] = useState(0);

  // Redirect if no email is passed
  useEffect(() => {
    if (!email) {
      navigate("/signup");
    }
  }, [email, navigate]);

  // Countdown timer for resend button
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer); // cleanup on unmount
    }
  }, [countdown]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!code || code.length !== 6) {
      setError("Please enter a valid 6-digit code");
      return;
    }

    setLoading(true);
    try {
      const result = await verifyEmail(email, code);

      if (result && result.success) {
        setSuccess("Email verified successfully! Redirecting to dashboard...");
        setTimeout(() => navigate("/dashboard"), 2000);
      } else if (result && result.message) {
        setError(result.message);
      } else {
        setError("Invalid verification code. Please try again.");
      }
    } catch (err) {
      setError("Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setError("");
    setSuccess("");
    setResendLoading(true);

    try {
      const result = await resendCode(email);

      if (result && result.success) {
        setSuccess("Verification code sent! Check your email.");
        setCountdown(60); // 60 seconds cooldown
      } else if (result && result.message) {
        setError(result.message);
      } else {
        setError("Failed to resend code. Try again later.");
      }
    } catch (err) {
      setError("Something went wrong. Please try again later.");
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-5 bg-gradient-to-br from-indigo-500 to-purple-700">
      <div className="w-full max-w-md">
        <div className="bg-white p-10 rounded-xl shadow-lg">
          <h1 className="text-2xl font-bold mb-3 text-center">Verify Your Email</h1>
          <p className="text-gray-600 text-center mb-8">
            We've sent a 6-digit verification code to <strong>{email}</strong>
          </p>

          {error && (
            <div className="bg-red-100 text-red-700 px-4 py-3 rounded-md mb-6 text-center">
              {error}
            </div>
          )}
          {success && (
            <div className="bg-green-100 text-green-700 px-4 py-3 rounded-md mb-6 text-center">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mb-6">
            <div className="mb-5">
              <label htmlFor="code" className="block mb-2 font-medium text-gray-700">
                Verification Code
              </label>
              <input
                type="text"
                id="code"
                name="code"
                placeholder="Enter 6-digit code"
                value={code}
                autoComplete="one-time-code"
                onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                maxLength={6}
                disabled={loading}
                className={`w-full text-center text-xl tracking-widest px-4 py-3 rounded-lg border-2
                  transition-colors
                  ${error ? "border-red-600 focus:border-red-600" : "border-gray-300 focus:border-indigo-500"}
                  outline-none disabled:bg-gray-100 disabled:cursor-not-allowed
                `}
              />
            </div>

            <button
              type="submit"
              disabled={loading || code.length !== 6}
              className="w-full bg-indigo-600 text-white font-semibold py-4 rounded-lg text-base hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed transition"
            >
              {loading ? "Verifying..." : "Verify Email"}
            </button>
          </form>

          <div className="text-center pt-5 border-t border-gray-200">
            <p className="text-gray-600 mb-2">Didn't receive the code?</p>
            <button
              onClick={handleResend}
              disabled={resendLoading || countdown > 0}
              className="text-indigo-600 font-semibold underline disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {resendLoading ? "Sending..." : countdown > 0 ? `Resend in ${countdown}s` : "Resend Code"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
