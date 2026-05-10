import React from "react";
import { Navigate, useLocation } from "react-router";
import { useAuth } from "../../contexts/AuthContexts.jsx";

const ProtectedRoute = ({ children }) => {
    const { currentUser, loading } = useAuth();
    const location = useLocation();

    // Show loading while Firebase checks auth
    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen">
                Loading...
            </div>
        );
    }

    // Redirect if not logged in
    if (!currentUser) {
        return (
            <Navigate
                to="/sign-in"
                state={{ from: location }}
                replace
            />
        );
    }

    return children;
};

export default ProtectedRoute;