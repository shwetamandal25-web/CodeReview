
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authApi";
import useAuth from "../hooks/useAuth";
import "./Login.css";

function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            setLoading(true);

            const data = await loginUser({
                email,
                password
            });

            login(data.user, data.token);

            alert("Login successful!");

            navigate("/dashboard");

        } catch (error) {
            alert(error.message || "Login failed!");
            console.error("Login error:", error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="login-container">

            <div className="login-background-glow glow-blue"></div>
            <div className="login-background-glow glow-green"></div>

            <div className="login-wrapper">

                <section className="login-visual">

                    <Link to="/login" className="login-brand">
                        <span className="brand-icon">{"</>"}</span>
                        CodeReview<span>.</span>
                    </Link>

                    <div className="login-visual-content">
                        <span className="login-tag">
                            ✦ YOUR DEVELOPER SPACE
                        </span>

                        <h1>
                            Welcome to your
                            <span> coding universe.</span>
                        </h1>

                        <p>
                            Connect with developers, share your code,
                            exchange ideas and become better with every review.
                        </p>
                    </div>

                    <div className="login-robot-area">

                        <div className="login-orbit orbit-a"></div>
                        <div className="login-orbit orbit-b"></div>

                        <div className="login-floating-symbol symbol-a">
                            {"</>"}
                        </div>

                        <div className="login-floating-symbol symbol-b">
                            {"{ }"}
                        </div>

                        <div className="login-floating-symbol symbol-c">
                            {"01"}
                        </div>

                        <div className="login-robot">
                            🤖
                        </div>

                        <div className="robot-message">
                            <span className="message-dot"></span>
                            Hey developer! Let's get started.
                        </div>

                    </div>

                    <div className="login-visual-footer">
                        CODE <span>•</span> CREATE <span>•</span> CONNECT
                    </div>

                </section>

                <section className="login-form-section">

                    <div className="login-card">

                        <div className="login-card-icon">
                            🔐
                        </div>

                        <span className="login-welcome-label">
                            WELCOME BACK
                        </span>

                        <h2>Login to your account</h2>

                        <p className="login-subtitle">
                            We're happy to see you again!
                            Enter your details below.
                        </p>

                        <form onSubmit={handleSubmit}>

                            <div className="form-group">
                                <label htmlFor="login-email">
                                    Email Address
                                </label>

                                <div className="login-input-wrapper">
                                    <span className="input-icon">✉</span>

                                    <input
                                        id="login-email"
                                        type="email"
                                        placeholder="Enter your email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="login-password">
                                    Password
                                </label>

                                <div className="login-input-wrapper">
                                    <span className="input-icon">🔒</span>

                                    <input
                                        id="login-password"
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Enter your password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />

                                    <button
                                        type="button"
                                        className="password-toggle"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? "Hide" : "Show"}
                                    </button>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="login-submit-button"
                                disabled={loading}
                            >
                                {loading ? "Logging in..." : "Login to Account"}
                                {!loading && <span> →</span>}
                            </button>

                        </form>

                        <div className="login-divider">
                            <span></span>
                            <small>NEW HERE?</small>
                            <span></span>
                        </div>

                        <p className="register-link">
                            Don't have an account?
                            <Link to="/register"> Create Account</Link>
                        </p>

                        <div className="login-security-note">
                            <span>🛡️</span>
                            Your account is safe with us.
                        </div>

                    </div>

                </section>

            </div>
        </div>
    );
}

export default Login;
