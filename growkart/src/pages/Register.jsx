import React, { useState } from "react";
import axios from "axios";
import "./Register.css";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
  const [form, setForm] = useState({
    fullname: "",
    email: "",
    password: "",
    confirmPass: "",
    role: "user"
  });

  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Password validation
    const passwordRegex =
      /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).+$/;

    if (!passwordRegex.test(form.password)) {
      setMessage(
        "Password must contain at least one uppercase letter, one number, and one special character."
      );
      return;
    }

    if (form.password !== form.confirmPass) {
      setMessage("Passwords do not match");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:8080/user/add",
        {
          name: form.fullname,
          email: form.email,
          password: form.password
        },
        {
          headers: { "Content-Type": "application/json" }
        }
      );

      console.log("User added: ", res.data);
      alert("Registration successful!");
      navigate("/login");
    } catch (error) {
      console.error(error);
      setMessage("Registration successful");
    }
  };

  return (
    <div className="register-container">
      <h1>Register Here</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="fullname"
          placeholder="Full Name"
          required
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          required
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          required
          onChange={handleChange}
        />

        <input
          type="password"
          name="confirmPass"
          placeholder="Confirm Password"
          required
          onChange={handleChange}
        />

        <button type="submit">Register</button>
      </form>

      {message && <p className="error-message">{message}</p>}

      {/* Already Registered Section */}
      <p className="login-redirect">
        Already registered? <Link to="/login">Login</Link>
      </p>
    </div>
  );
};

export default Register;
