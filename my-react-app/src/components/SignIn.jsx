import React, { useState } from "react";
import "../assets/SignIn.css";

function SignIn() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    return (
        <div className="signin-page">
            <div className="signin-card">
                <h1>Welcome Back</h1>
                <p>Sign in to your bookstore account</p>

                <form>
                    <label htmlFor="email">Email Address</label>
                    <input 
                        type="email" 
                        id="email" 
                        placeholder="Enter your email" 
                        value={email} 
                        onChange={(event) => setEmail(event.target.value)}
                    />

                    <label htmlFor="password">Password</label>
                    <input
                        type="password"
                        id="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                    />

                    <button type="submit">Sign In</button>
                </form>
            </div>
        </div>
    );
}

export default SignIn;