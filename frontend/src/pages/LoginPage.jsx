
import { useState, useContext, useEffect } from "react";
import AuthLayout from "../components/auth/AuthLayout";
import FormInput from "../components/auth/FormInput";
import Button from "../components/ui/Button";
import { AuthContext } from "../context/AuthContext.js";
import { Link, useLocation, useNavigate } from "react-router-dom";

function LoginPage() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [showMessage, setShowMessage] = useState(true);

    const navigate = useNavigate();
    const location = useLocation();
    const message = location.state?.message ?? "";

    const { loginUser } = useContext(AuthContext);

    useEffect(() => {
        if (!message) return;

        const timer = setTimeout(() => {
            setShowMessage(false);
        }, 3000);

        return () => clearTimeout(timer);
    }, [message]);

    async function handleSubmit(e) {
        e.preventDefault();

        setError("");
        setIsLoading(true);

        try {
            await loginUser({ email, password });

            navigate("/profile", {
                state: {
                    message: "You have entered your account successfully!"
                }
            });

        } catch (error) {
            setError(error.response?.data?.message || "Login failed. Please check your credentials.");
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <AuthLayout>
            <div>
                <h2 className="auth-title">Welcome Back</h2>

                <p className="auth-description">
                    Sign in to your account
                </p>

                <form className="auth-form" onSubmit={handleSubmit}>

                    <FormInput
                        label="Email"
                        type="email"
                        value={email}
                        onChange={setEmail}
                    />

                    <FormInput
                        label="Password"
                        type="password"
                        value={password}
                        onChange={setPassword}
                    />

                    <Link to="/forgot-password" className="auth-forgot">
                        Forgot password?
                    </Link>

                    {error && <p role="alert">{error}</p>}

                    <Button type="submit">
                        {isLoading ? "Signing in..." : "Sign In"}
                    </Button>

                </form>

                {message && showMessage && (
                    <p role="status">
                        {message}
                    </p>
                )}

                <p className="auth-footer">
                    Don't have an account? <a href="/register">Sign up</a>
                </p>
            </div>
        </AuthLayout>
    );
}

export default LoginPage;
