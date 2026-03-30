import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./Forgotpassword.css";

const Forgot = () => {
  const [form, setForm] = useState({
    email: "",
    otp: "",
    password: "",
    confirmPassword: ""
  });

  const [message, setMessage] = useState("");
  const [otpSent, setOtpSent] = useState(false); // Track if OTP is sent

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Step 1: Send OTP
  const sendOtp = async () => {
    if (!form.email) {
      setMessage("Please enter your email to receive OTP ❌");
      return;
    }

    try {
      const res = await axios.post("http://localhost:8080/user/sendOtp", {
        email: form.email
      });
      setMessage(res.data.message || "OTP sent to your email ✅");
      setOtpSent(true);
    } catch (error) {
      console.error(error);
      setMessage(error.response?.data || "Failed to send OTP ❌");
    }
  };

  // Step 2: Verify OTP & Reset Password
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Password validation: at least 1 uppercase, 1 number, 1 special char
    const passwordRegex =
      /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).+$/;

    if (!passwordRegex.test(form.password)) {
      setMessage(
        "Password must contain at least one uppercase letter, one number, and one special character ❌"
      );
      return;
    }

    if (form.password !== form.confirmPassword) {
      setMessage("Passwords do not match ❌");
      return;
    }

    if (!form.otp) {
      setMessage("Please enter the OTP sent to your email ❌");
      return;
    }

    try {
      const res = await axios.post("http://localhost:8080/user/reset-password", {
        email: form.email,
        otp: form.otp,
        newPassword: form.password
      });

      setMessage(res.data.message || "Password reset successfully ✅");
    } catch (error) {
      console.error(error);
      setMessage(error.response?.data || "Password reset failed ❌");
    }
  };

  return (
    <div className="forgot-page">
      <div className="forgot-card">
        <h2>Reset Password</h2>
        <p className="subtitle">
          Enter your email to receive OTP and reset your password.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          {!otpSent && (
            <button
              type="button"
              className="btn-secondary"
              onClick={sendOtp}
            >
              Send OTP
            </button>
          )}

          {otpSent && (
            <>
              <div className="field">
                <label>OTP</label>
                <input
                  type="text"
                  name="otp"
                  placeholder="Enter OTP"
                  value={form.otp}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="field">
                <label>New Password</label>
                <input
                  type="password"
                  name="password"
                  placeholder="New Password"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="field">
                <label>Confirm Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="btn-primary">
                Reset Password
              </button>
            </>
          )}
        </form>

        {message && <p className="message">{message}</p>}

        <div className="forgot-links">
          <Link to="/login">Back to Login</Link>
          <Link to="/register">Create New Account</Link>
        </div>
      </div>
    </div>
  );
};

export default Forgot;
