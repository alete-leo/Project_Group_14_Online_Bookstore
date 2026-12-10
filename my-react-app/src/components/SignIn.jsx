import React, { useState } from "react";
import "../assets/SignIn.css";

function SignIn() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            const response = await fetch("http://localhost:3000/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email,
                    password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.error || "Login failed.");
                return;
            }

            setMessage(`Welcome back, ${data.user.name}!`);

            setPassword("");
        } catch (error) {
            console.error("Login error:", error);
            setMessage("Unable to connect to the server.");
        }
    };

    return (
        <div className="signin-page">
            <div className="signin-card">
                <h1>Welcome</h1>
                <p>Sign in to your bookstore account</p>

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            required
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

                {message && <p>{message}</p>}

                <div className="register-link">
                    <p>Don't have an account? <a href="/signup">Register</a></p>
                </div>

            </div>
        </div>
    );
}

export default SignIn;