
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/authApi";
import "./Register.css";

function Register() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();

        if (password !== confirmPassword) {
            alert("Password and Confirm Password do not match!");
            return;
        }

        if (password.length < 6) {
            alert("Password must be at least 6 characters!");
            return;
        }

        try {
            setLoading(true);

            const data = await registerUser({
                name,
                email,
                password
            });

            alert(data.message || "Registration successful!");

            setName("");
            setEmail("");
            setPassword("");
            setConfirmPassword("");

            navigate("/login");

        } catch (error) {
            alert(error.message || "Registration failed!");
            console.error("Registration error:", error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="register-container">

            <div className="register-glow register-glow-blue"></div>
            <div className="register-glow register-glow-green"></div>

            <div className="register-wrapper">

                <section className="register-visual">

                    <Link to="/register" className="register-brand">
                        <span className="register-brand-icon">{"</>"}</span>
                        CodeReview<span>.</span>
                    </Link>

                    <div className="register-visual-content">
                        <span className="register-tag">
                            ✦ JOIN THE COMMUNITY
                        </span>

                        <h1>
                            Your coding journey
                            <span> starts here.</span>
                        </h1>

                        <p>
                            Create your account, share your ideas,
                            get feedback and connect with developers
                            who love building amazing things.
                        </p>
                    </div>

                    <div className="register-robot-area">

                        <div className="register-orbit register-orbit-one"></div>
                        <div className="register-orbit register-orbit-two"></div>

                        <div className="register-floating-code register-code-one">
                            {"</>"}
                        </div>

                        <div className="register-floating-code register-code-two">
                            {"{ }"}
                        </div>

                        <div className="register-floating-code register-code-three">
                            {"01"}
                        </div>

                        <div className="register-robot">🤖</div>

                        <div className="register-robot-message">
                            <span></span>
                            A new developer is joining us!
                        </div>

                    </div>

                    <div className="register-visual-footer">
                        CODE <span>•</span> CREATE <span>•</span> CONNECT
                    </div>

                </section>

                <section className="register-form-section">

                    <div className="register-card">

                        <div className="register-card-icon">🚀</div>

                        <span className="register-welcome-label">
                            CREATE YOUR ACCOUNT
                        </span>

                        <h2>Let's get you started!</h2>

                        <p className="register-subtitle">
                            Fill in your details to join CodeReview.
                        </p>

                        <form onSubmit={handleSubmit}>

                            <div className="register-form-group">
                                <label htmlFor="register-name">Full Name</label>

                                <div className="register-input-wrapper">
                                    <span>👤</span>
                                    <input
                                        id="register-name"
                                        type="text"
                                        placeholder="Enter your full name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="register-form-group">
                                <label htmlFor="register-email">Email Address</label>

                                <div className="register-input-wrapper">
                                    <span>✉</span>
                                    <input
                                        id="register-email"
                                        type="email"
                                        placeholder="Enter your email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="register-form-group">
                                <label htmlFor="register-password">Password</label>

                                <div className="register-input-wrapper">
                                    <span>🔒</span>
                                    <input
                                        id="register-password"
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Create a password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                    <button
                                        type="button"
                                        className="register-password-toggle"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? "Hide" : "Show"}
                                    </button>
                                </div>
                                <small className="register-hint">
                                    Minimum 6 characters
                                </small>
                            </div>

                            <div className="register-form-group">
                                <label htmlFor="register-confirm">
                                    Confirm Password
                                </label>

                                <div className="register-input-wrapper">
                                    <span>🔐</span>
                                    <input
                                        id="register-confirm"
                                        type={showConfirmPassword ? "text" : "password"}
                                        placeholder="Confirm your password"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        required
                                    />
                                    <button
                                        type="button"
                                        className="register-password-toggle"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    >
                                        {showConfirmPassword ? "Hide" : "Show"}
                                    </button>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="register-submit-button"
                                disabled={loading}
                            >
                                {loading ? "Creating Account..." : "Create My Account"}
                                {!loading && <span> →</span>}
                            </button>

                        </form>

                        <div className="register-divider">
                            <span></span>
                            <small>ALREADY A MEMBER?</small>
                            <span></span>
                        </div>

                        <p className="login-link">
                            Already have an account?
                            <Link to="/login"> Login here</Link>
                        </p>

                        <div className="register-security-note">
                            🛡️ Your information stays secure.
                        </div>

                    </div>

                </section>

            </div>
        </div>
    );
}

export default Register;
