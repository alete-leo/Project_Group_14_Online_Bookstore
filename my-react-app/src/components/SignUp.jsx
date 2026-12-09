import React, { useState } from "react";
import "../assets/SignUp.css";

function SignUp() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    return (
        <div className="signup-page">
            <div className="signup-card">
                <h1>Signup</h1>

                <form>
                    <div className="input-group">
                        <input
                            type="name"
                            placeholder="Full Name"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                        />
                    </div>

                    <div className="input-group">
                        <input
                            type="email"
                            placeholder="Email Address"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                        />
                    </div>

                    <div className="input-group">
                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                        />
                    </div>

                    <div className="input-group">
                        <input
                            type="confirmPassword"
                            placeholder="Confirm Password"
                            value={confirmPassword} 
                            onChange={(event) => setConfirmPassword(event.target.value)}
                        />
                    </div>

                    <button type="submit">Sign Up</button>

                </form>

                <div className="login-link">
                    <p>Already have an account? <a href="/signin">Log In</a></p>
                </div>

            </div>
        </div>
    )
    
}

export default SignUp;