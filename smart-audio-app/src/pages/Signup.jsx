import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Signup.css";
import signupArt from "../assets/loginArt.png";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Signup = () => {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [error, setError] = useState("");

  /* ===== RESEND OTP STATE ===== */
  const [resendTimer, setResendTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);

  /* ===== OTP TIMER ===== */
  useEffect(() => {
    if (step === 2 && !canResend) {
      const timer = setInterval(() => {
        setResendTimer((prev) => {
          if (prev === 1) {
            clearInterval(timer);
            setCanResend(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [step, canResend]);

  const isStrongPassword = (pwd) =>
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(pwd);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      /* STEP 1 — SEND OTP */
      if (step === 1) {
        if (!name || !email)
          return setError("Name and Email are required");

        if (!email.endsWith("@gmail.com"))
          return setError("Only @gmail.com emails allowed");

        const res = await fetch("http://localhost:3002/api/auth/send-otp", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email })
        });

        const data = await res.json();
        if (!res.ok) return setError(data.message);

        setResendTimer(60);
        setCanResend(false);
        setStep(2);
      }

      /* STEP 2 — VERIFY OTP */
      else if (step === 2) {
        if (!otp) return setError("OTP is required");

        const res = await fetch("http://localhost:3002/api/auth/verify-otp", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, otp })
        });

        const data = await res.json();
        if (!res.ok) return setError(data.message);

        setStep(3);
      }

      /* STEP 3 — SET PASSWORD */
      else if (step === 3) {
        if (!password || !confirmPassword)
          return setError("All fields are required");

        if (password !== confirmPassword)
          return setError("Passwords do not match");

        if (!isStrongPassword(password))
          return setError(
            "Password must contain uppercase, lowercase, number & special character"
          );

        const res = await fetch(
          "http://localhost:3002/api/auth/complete-signup",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, password })
          }
        );

        const data = await res.json();
        if (!res.ok) return setError(data.message);

        navigate("/login");
      }
    } catch {
      setError("Server error. Try again.");
    }
  };

  /* ===== RESEND OTP ===== */
  const handleResendOtp = async () => {
    try {
      setCanResend(false);
      setResendTimer(60);

      await fetch("http://localhost:3002/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email })
      });
    } catch {
      setError("Failed to resend OTP");
    }
  };

  return (
    <div className="signup-wrapper">
      {/* LEFT */}
      <div className="signup-left">
        <img src={signupArt} alt="audio ai" className="signup-img" />
        <h2 className="left-title">
          Join ClearWave AI and Enjoy Noise-Free Audio!
        </h2>
        <p className="left-sub">
          ClearWave AI cleans background noise, enhances voice clarity, and
          converts speech into text instantly.
        </p>
      </div>

      {/* RIGHT */}
      <div className="signup-right">
        <h1 className="signup-title">Create Account</h1>

        <p className="login-info">
          Already a member? <Link to="/login">Log In</Link>
        </p>

        <form className={`signup-form step-${step}`} onSubmit={handleSubmit}>
          {/* NAME + EMAIL */}
          {step <= 2 && (
            <>
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                disabled={step === 2}
                onChange={(e) => setName(e.target.value)}
              />

              <input
                type="email"
                placeholder="Email Address"
                value={email}
                disabled={step === 2}
                onChange={(e) => setEmail(e.target.value)}
              />
            </>
          )}

          {/* OTP */}
          {step === 2 && (
  <>
    <input
      type="text"
      placeholder="Enter OTP"
      value={otp}
      onChange={(e) => setOtp(e.target.value)}
    />

    {/* VERIFY BUTTON — SAME AS BEFORE */}
    <button className="signup-btn" type="submit">
      Verify OTP
    </button>

    {/* RESEND OTP — RIGHT SIDE */}
    <div style={{ textAlign: "right", marginTop: "8px" }}>
      <button
        type="button"
        onClick={handleResendOtp}
        disabled={!canResend}
        style={{
          background: "transparent",
          border: "none",
          fontSize: "14px",
          color: canResend ? "#000" : "#999",
          cursor: canResend ? "pointer" : "not-allowed"
        }}
      >
        {canResend ? "Resend OTP" : `Resend OTP in ${resendTimer}s`}
      </button>
    </div>
  </>
)}


          {/* PASSWORD */}
          {step === 3 && (
            <>
              <div className="password-field">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <span onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>

              <div className="password-field">
                <input
                  type={showConfirm ? "text" : "password"}
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
                <span onClick={() => setShowConfirm(!showConfirm)}>
                  {showConfirm ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>

              <button className="signup-btn" type="submit">
                Create Account
              </button>
            </>
          )}

          {/* SEND OTP BUTTON */}
          {step === 1 && (
            <button className="signup-btn" type="submit">
              Send OTP
            </button>
          )}

          {error && <p style={{ color: "red" }}>{error}</p>}
        </form>
      </div>
    </div>
  );
};

export default Signup;
