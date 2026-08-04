import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { NavLink, useNavigate,useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import { api } from "../../api/axios";
import { useContext } from "react";
import { AppContext } from "../../context/AppContext";

const Signup = () => {
    const navigate=useNavigate();
    const location=useLocation();
    const {setUser}=useContext(AppContext);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState({});

    const clearError = (field) => {//for clearing the error messages
        setError((prev) => ({//prev stores the current state value
            ...prev,//the spread operators destructres the entire object so we dont need to write the rest of the fields and only need to write the property that is to be updated
            [field]: "",
        }));
    };

    const handleSubmission = (e) => {
        e.preventDefault();

        let newError = {};

        // Username
        if (name.trim().length < 3) {
            newError.name = "Username must be at least 3 characters.";
        }

        // Email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            newError.email = "Please enter a valid email.";
        }

        // Password
        if (password.length < 8) {
            newError.password = "Password must be at least 8 characters.";
        }

        // Confirm Password
        if (password !== confirmPassword) {
            newError.confirmPassword = "Passwords do not match.";
        }

        if (Object.keys(newError).length > 0) {//Object.keys returns all the keys of the key-value pair in form of an array
            setError(newError);
            return;
        }

        const user = {
            name,
            email,
            password,
        };

        console.log(user);

        const fetchUser=async ()=>{
            try{
                const response=await api.post("/auth/signup",user);
                console.error(response.data.user);
                toast.success(`Welcome ${response.data.user.name}`);
                setName("");
                setEmail("");
                setPassword("");
                setConfirmPassword("");
                setUser(user);
                const from = location.state?.from || "/";
                navigate(from);
            }
            catch(err){
                console.error(err.response);
                toast.error(err.response.data.message);
            }
        }

        fetchUser();

    };



    return (
        <div className="min-h-[80vh] flex items-center justify-center bg-gray-50/50 px-4 py-10">
            <form onSubmit={handleSubmission} className="w-full max-w-md">
                <div className="bg-white border border-gray-200 rounded-2xl shadow-lg p-8">

                    {/* Heading */}
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold text-gray-900">
                            Create Account
                        </h1>

                        <p className="text-gray-500 mt-2 text-sm">
                            Join Neuron and start buying & selling quality study notes.
                        </p>
                    </div>

                    {/* Username */}
                    <div className="mb-5">
                        <label
                            htmlFor="username"
                            className="block text-sm font-semibold text-gray-700 mb-2"
                        >
                            Username
                        </label>

                        <input
                            id="username"
                            type="text"
                            required
                            value={name}
                            onChange={(e) => {
                                setName(e.target.value);
                                clearError("name");
                            }}
                            autoComplete="username"
                            placeholder="Enter your username"
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none transition focus:border-black focus:ring-2 focus:ring-black"
                        />

                        {error.name && (
                            <p className="mt-2 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
                                {error.name}
                            </p>
                        )}
                    </div>

                    {/* Email */}
                    <div className="mb-5">
                        <label
                            htmlFor="email"
                            className="block text-sm font-semibold text-gray-700 mb-2"
                        >
                            Email
                        </label>

                        <input
                            id="email"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                clearError("email");
                            }}
                            autoComplete="email"
                            placeholder="Enter your email"
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none transition focus:border-black focus:ring-2 focus:ring-black"
                        />
                        {error.email && (
                            <p className="mt-2 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
                                {error.email}
                            </p>
                        )}
                    </div>

                    {/* Password */}
                    <div className="mb-6">
                        <label
                            htmlFor="password"
                            className="block text-sm font-semibold text-gray-700 mb-2"
                        >
                            Password
                        </label>

                        <input
                            id="password"
                            type="password"
                            required
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                clearError("password");
                            }}
                            autoComplete="new-password"
                            placeholder="Enter your password"
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none transition focus:border-black focus:ring-2 focus:ring-black"
                        />
                        {error.password && (
                            <p className="mt-2 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
                                {error.password}
                            </p>
                        )}
                    </div>

                    {/* Confirm Password */}
                    <div className="mb-6">
                        <label
                            htmlFor="confirmPassword"
                            className="block text-sm font-semibold text-gray-700 mb-2"
                        >
                            Confirm Password
                        </label>

                        <input
                            id="confirmPassword"
                            type="password"
                            required
                            value={confirmPassword}
                            onChange={(e) => {
                                setConfirmPassword(e.target.value);
                                clearError("confirmPassword");
                            }}
                            autoComplete="new-password"
                            placeholder="Enter your password"
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none transition focus:border-black focus:ring-2 focus:ring-black"
                        />


                        {error.confirmPassword && (
                            <p className="mt-2 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
                                {error.confirmPassword}
                            </p>
                        )}

                    </div>

                    {/* Signup Button */}
                    <button
                        type="submit"
                        className="w-full bg-black text-white rounded-lg py-3 font-semibold hover:bg-gray-800 transition"
                    >
                        Create Account
                    </button>

                    {/* Login Link */}
                    <p className="text-center text-sm text-gray-500 mt-6">
                        Already have an account?{" "}
                        <NavLink
                            to="/user/login"
                            className="font-semibold text-black hover:underline"
                        >
                            Login
                        </NavLink>
                    </p>
                </div>
            </form>
        </div>
    );
};

export default Signup;