import React from "react";
import { Link } from "react-router";
import { useAuth } from "../../../contexts/AuthContexts.jsx";
import { auth } from "../../../firebase.js";
import { signOut } from "firebase/auth";

const NavBar = () => {
    const { currentUser } = useAuth();

    const handleSignOut = async () => {
        try {
            await signOut(auth);
        } catch (error) {
            console.log("Logout error:", error);
        }
    };

    return (
        <nav className="bg-black/80 backdrop-blur-lg border-b border-gray-900 sticky top-0 z-50">
            <div className="max-w-6xl mx-auto px-6">
                <div className="navbar py-5">

                    {/* Logo */}
                    <div className="navbar-start">
                        <a
                            href="#"
                            className="text-2xl font-bold text-white flex items-center gap-2"
                        >
                            <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
                                Your
                            </span>
                            Brand
                        </a>
                    </div>

                    {/* Desktop Menu */}
                    <div className="navbar-center hidden lg:flex">
                        <ul className="menu menu-horizontal px-1 text-gray-300 gap-8 text-[15px]">

                            <li>
                                <Link to="/" className="hover:text-white transition-colors">
                                    Home
                                </Link>
                            </li>

                            <li>
                                <Link to="/about" className="hover:text-white transition-colors">
                                    About
                                </Link>
                            </li>

                            <li>
                                <Link to="/items" className="hover:text-white transition-colors">
                                    Items
                                </Link>
                            </li>

                            <li>
                                <Link to="/additem" className="hover:text-white transition-colors">
                                    Add Item
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Right Side (AUTH SECTION) */}
                    <div className="navbar-end flex items-center gap-4">

                        {currentUser ? (
                            <>
                                {/* User Info */}
                                <div className="flex items-center gap-2 text-white">
                                    <img
                                        src={currentUser.photoURL}
                                        alt="user"
                                        className="w-8 h-8 rounded-full"
                                    />
                                    <span className="hidden md:block">
                                        {currentUser.displayName}
                                    </span>
                                </div>

                                {/* Logout */}
                                <button
                                    onClick={handleSignOut}
                                    className="btn bg-red-500 text-white hover:bg-red-600 px-5 rounded-2xl"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <Link
                                to="/sign-in"
                                className="btn bg-white text-black hover:bg-gray-200 px-6 rounded-2xl font-semibold"
                            >
                                Login
                            </Link>
                        )}

                        {/* Mobile Menu Button */}
                        <div className="lg:hidden">
                            <button className="btn btn-ghost btn-square text-white">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-6 w-6"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                </svg>
                            </button>
                        </div>

                    </div>
                </div>
            </div>
        </nav>
    );
};

export default NavBar;