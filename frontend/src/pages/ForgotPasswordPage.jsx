
import { useState, useContext } from "react";
import { Link } from "react-router-dom";

import { AuthContext } from "../context/AuthContext.js";
function ForgotPasswordPage() {

    const { forgotPasswordUser } = useContext(AuthContext);

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [email, setEmail] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setMessage("");

        try {
            await forgotPasswordUser(email);

            setMessage(
                "If an account exists with this email, a reset link will be sent."
            );

        } catch (err) {
            console.log(err);
            setError("Something went wrong. Please try again.");
        }
    };

    return (
        <main className="auth-page">

            <div className="auth-content auth-content--single">

                <section className="auth-card">

                    <h1 className="auth-title">
                        Forgot Password
                    </h1>

                    <p className="auth-description">
                        Enter your email address and we'll send you a password reset link.
                    </p>

                    <form className="auth-form" onSubmit={handleSubmit}>

                        <div className="form-input">

                            <label htmlFor="email">
                                Email Address
                            </label>

                            <input
                                id="email"
                                type="email"
                                value={email}
                                placeholder="Enter your email address"
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />

                        </div>

                        {error && (
                            <p className="auth-message auth-error" role="alert">
                                {error}
                            </p>
                        )}

                        {message && (
                            <p className="auth-message auth-success" role="status">
                                {message}
                            </p>
                        )}

                        <button type="submit" className="auth-button">
                            Send Reset Link
                        </button>

                    </form>

                    <Link to="/login" className="auth-back-link">
                        Back to Login
                    </Link>

                </section>

            </div>

        </main>
    );
}

export default ForgotPasswordPage;
