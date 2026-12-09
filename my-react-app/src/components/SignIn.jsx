import React, { useState } from "react";
import "../assets/SignIn.css";

function SignIn() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    return (
        <div className="signin-page">
            <div className="signin-card">
                <h1>Welcome</h1>
                <p>Sign in to your bookstore account</p>

                <form>
                    <div className="input-group">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                        />
                    </div>

                    <div className="input-group">
                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                        />
                    </div>

                    <div className="signin-options">
                        <div className="remember-me">
                            <input type="checkbox" />
                            <label>Remember me</label>
                        </div>
                        <a href='#'>Forgot password?</a>
                    </div>

                    <button type="submit">Login</button>

                </form>

                <div className="register-link">
                    <p>Don't have an account? <a href="/signup">Register</a></p>
                </div>

            </div>
        </div>
    );
}

export default SignIn;