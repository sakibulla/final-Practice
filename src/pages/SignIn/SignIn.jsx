import React, { useEffect, useState } from "react";
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
    GoogleAuthProvider,
} from "firebase/auth";
import { auth } from "../../firebase";
import { useAuth } from "../../contexts/AuthContexts.jsx";
import { useNavigate } from "react-router";

const SignIn = () => {
    const [mode, setMode] = useState("login");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const { currentUser } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (currentUser) {
            navigate("/");
        }
    }, [currentUser, navigate]);

    const resetForm = () => {
        setEmail("");
        setPassword("");
        setConfirmPassword("");
        setError("");
    };

    const handleGoogleSignIn = async () => {
        setLoading(true);
        setError("");

        const provider = new GoogleAuthProvider();

        try {
            await signInWithPopup(auth, provider);
            navigate("/");
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        setLoading(true);

        try {
            if (!email || !password) {
                throw new Error("Please enter both email and password.");
            }

            if (mode === "register") {
                if (password.length < 6) {
                    throw new Error("Password must be at least 6 characters.");
                }
                if (password !== confirmPassword) {
                    throw new Error("Passwords do not match.");
                }
                await createUserWithEmailAndPassword(auth, email, password);
            } else {
                await signInWithEmailAndPassword(auth, email, password);
            }

            navigate("/");
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    const toggleMode = () => {
        setMode((current) => (current === "login" ? "register" : "login"));
        resetForm();
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-7 col-lg-5">
                    <div className="card shadow-sm">
                        <div className="card-body p-4">
                            <div className="d-flex justify-content-between align-items-center mb-4">
                                <div>
                                    <h2 className="mb-1">
                                        {mode === "login" ? "Sign In" : "Register"}
                                    </h2>
                                    <p className="text-muted mb-0">
                                        {mode === "login"
                                            ? "Access your account using email or Google."
                                            : "Create a new account with email and password."}
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    className="btn btn-sm btn-outline-secondary"
                                    onClick={toggleMode}
                                >
                                    {mode === "login" ? "Register" : "Login"}
                                </button>
                            </div>

                            {error && (
                                <div className="alert alert-danger">
                                    {error}
                                </div>
                            )}

                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label htmlFor="email" className="form-label">
                                        Email
                                    </label>
                                    <input
                                        id="email"
                                        type="email"
                                        className="form-control"
                                        placeholder="you@example.com"
                                        value={email}
                                        onChange={(event) => setEmail(event.target.value)}
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="password" className="form-label">
                                        Password
                                    </label>
                                    <input
                                        id="password"
                                        type="password"
                                        className="form-control"
                                        placeholder="Enter password"
                                        value={password}
                                        onChange={(event) => setPassword(event.target.value)}
                                        required
                                    />
                                </div>
                                {mode === "register" && (
                                    <div className="mb-3">
                                        <label htmlFor="confirmPassword" className="form-label">
                                            Confirm Password
                                        </label>
                                        <input
                                            id="confirmPassword"
                                            type="password"
                                            className="form-control"
                                            placeholder="Repeat password"
                                            value={confirmPassword}
                                            onChange={(event) => setConfirmPassword(event.target.value)}
                                            required
                                        />
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    className="btn btn-primary w-100"
                                    disabled={loading}
                                >
                                    {loading
                                        ? mode === "login"
                                            ? "Signing in..."
                                            : "Creating account..."
                                        : mode === "login"
                                        ? "Sign In"
                                        : "Register"}
                                </button>
                            </form>

                            <div className="text-center my-3">or</div>

                            <button
                                type="button"
                                onClick={handleGoogleSignIn}
                                disabled={loading}
                                className="btn btn-outline-primary w-100"
                            >
                                {loading ? "Please wait..." : "Continue with Google"}
                            </button>

                            <div className="text-center mt-3 small text-muted">
                                {mode === "login" ? (
                                    <>
                                        Don&apos;t have an account?{' '}
                                        <button
                                            type="button"
                                            className="btn btn-link p-0"
                                            onClick={toggleMode}
                                        >
                                            Register
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        Already have an account?{' '}
                                        <button
                                            type="button"
                                            className="btn btn-link p-0"
                                            onClick={toggleMode}
                                        >
                                            Sign in
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SignIn;
