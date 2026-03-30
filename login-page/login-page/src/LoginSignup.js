import React, { useState } from "react";
import "./Loginsignup.css";

function LoginSignup() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="container">
      <div className="form-box">

        <div className="toggle-btn">
          <button
            className={isLogin ? "active" : ""}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>

          <button
            className={!isLogin ? "active" : ""}
            onClick={() => setIsLogin(false)}
          >
            Signup
          </button>
        </div>

        {isLogin ? (
          <div className="form">
            <h2>Login</h2>
            <input type="email" placeholder="Email" />
            <input type="password" placeholder="Password" />
            <button className="submit-btn">Login</button>
          </div>
        ) : (
          <div className="form">
            <h2>Signup</h2>
            <input type="text" placeholder="Name" />
            <input type="email" placeholder="Email" />
            <input type="password" placeholder="Password" />
            <button className="submit-btn">Signup</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default LoginSignup;
