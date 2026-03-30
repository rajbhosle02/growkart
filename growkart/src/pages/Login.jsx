import axios from 'axios';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await axios.post(
      "http://localhost:8080/user/login",
      {
        email,
        password
      }
    );

    const user = response.data;

        localStorage.setItem("userId", user.userId);
    localStorage.setItem("role", user.role);
    localStorage.setItem("email", user.email);

    // store user
    localStorage.setItem(
      "user",
      JSON.stringify(user)
    );

    alert("Login successful");

    // role check
   if (user.role.toUpperCase() === "ADMIN") {
  navigate("/admin");
} else {
  navigate("/user");
}
  
  } catch (error) {
    alert(error.response?.data || "Invalid email or password");
    console.error(error);
  }
};

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>Login</h1>

        <form onSubmit={handleSubmit}>
          <div className="email">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="password">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
         <div className="forgot-password">
            <Link to="/forgotpassword">Forgot Password?</Link>
          </div>
          <button type="submit">Login</button>
        </form>

        <p>
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
