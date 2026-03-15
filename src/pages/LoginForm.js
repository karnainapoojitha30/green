import React, { useState } from "react";
import { Link , useNavigate} from "react-router-dom";
import "./LoginForm.css";

function LoginForm({ setIsLoggedIn }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
   const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Login Successful 🌿");
    setIsLoggedIn(true);
  navigate("/dashboard");   // redirect

    
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Login Now</h2>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group password-group">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <span
              className="eye"
              onClick={() => setShowPassword(!showPassword)}
            >
              👁
            </span>
          </div>

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>



        <p className="signup-text">
          Don’t have an account?{" "}
          <Link to="/signup">Sign Up</Link>
        </p>

        <Link to="/signup">
          <button className="signup-btn">Sign Up</button>
        </Link>
      </div>
    </div>
  );
}

export default LoginForm;