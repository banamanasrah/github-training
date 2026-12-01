
import { useState, useContext } from "react";
import { useSearchParams } from "react-router-dom";

import FormInput from "../components/auth/FormInput";
import Button from "../components/ui/Button";
import { AuthContext } from "../context/AuthContext.js";
import { useNavigate } from "react-router-dom";

function ResetPasswordPage() {

    const { resetPasswordUser } = useContext(AuthContext);

    const navigate = useNavigate();

    const [searchParams] = useSearchParams();
    const ResetToken = searchParams.get("token");

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const handleReset = async (e) => {
        e.preventDefault();

        setError("");
        setMessage("");

        if (!ResetToken) {
            setError("Invalid or expired reset link.");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords don't match.");
            return;
        }

        setIsLoading(true);

        try {
            await resetPasswordUser(ResetToken, password);

            navigate("/login", {
                state: {
                    message: "Your password has been reset successfully. Please log in."
                }
            });
            // setMessage("Your password has been reset successfully!");

        } catch (err) {
            console.log(err);
            setError("Password requirements not met! Please enter a valid password.");

        } finally {
            setIsLoading(false);
        }
    };

    return (
        <main className="auth-page">

            <div className="auth-content auth-content--single">

                <section className="auth-card">

                    <h1 className="auth-title">
                        Reset Password
                    </h1>

                    <p className="auth-description">
                        Create a new password for your account.
                    </p>

                    <form className="auth-form" onSubmit={handleReset}>

                        <FormInput
                            label="New Password"
                            type="password"
                            value={password}
                            onChange={setPassword}
                        />

                        <FormInput
                            label="Confirm Password"
                            type="password"
                            value={confirmPassword}
                            onChange={setConfirmPassword}
                        />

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

                        <Button
                            type="submit"
                            disable={isLoading}
                        >
                            {isLoading ? "Setting new password..." : "Reset Password"}
                        </Button>

                    </form>

                </section>

            </div>

        </main>
    );
}

export default ResetPasswordPage;
