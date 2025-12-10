import React from "react";
import { Link } from "react-router-dom";
// import "./App.css"; // import styles

const Login = ({ show, onClose }) => {
    // if (!show) return null; // hide modal when not active

    return (
        <div className="login-overlay">
            <div className="login-box">
                <h2>Login</h2>

                <input
                    type="text"
                    placeholder="Username or Email Address *"
                    className="login-input"
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="login-input"
                />

                <div className="login-row">
                    <label>
                        <input type="checkbox" /> Remember me
                    </label>
                    <Link to = "/">Forgot your password?</Link>
                </div>

                <div className="login-buttons">
                    <button className="login-btn">Login</button>
                    <button className="register-btn">Register</button>
                </div>
            </div>
        </div>
    );
}

export default Login;