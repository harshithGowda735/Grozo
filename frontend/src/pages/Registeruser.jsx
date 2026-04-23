import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import toast from 'react-hot-toast';
import Axios from '../utils/Axios';
import summaryapi from '../common/Summaryapi';

const RegisterUser = () => {
    const [userdata, setuserdata] = useState({
        name: "",
        email: "",
        password: "",
        confirmpassword: ""
    });

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handlechange = (e) => {
        setuserdata({ ...userdata, [e.target.name]: e.target.value });
    };

    const handlesubmit = async (e) => {
        e.preventDefault();

        if (Object.values(userdata).some(val => val === "")) {
            toast.error("All fields are required");
            return;
        }

        if (userdata.password !== userdata.confirmpassword) {
            toast.error("Passwords do not match");
            return;
        }

        setLoading(true);
        try {
            await Axios.post(summaryapi.registeruser.url, userdata);
            toast.success("Account created 🎉");
            navigate('/login');
        } catch (error) {
            toast.error(error.response?.data?.message || "Registration failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="min-h-screen bg-gradient-to-br from-white via-green-50 to-white flex items-center justify-center px-4">

            <div className="w-full max-w-sm">

                {/* 🔥 Greeting */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-8"
                >
                    <h1 className="text-3xl font-semibold text-gray-900">
                        Welcome to <span className="text-green-600">Grozo</span>
                    </h1>
                    <p className="text-gray-500 text-sm mt-2">
                        Create your account to continue
                    </p>
                </motion.div>

                {/* FORM */}
                <motion.form
                    onSubmit={handlesubmit}
                    initial="hidden"
                    animate="visible"
                    variants={{
                        hidden: {},
                        visible: {
                            transition: { staggerChildren: 0.12 }
                        }
                    }}
                    className="space-y-4"
                >

                    {/* Name */}
                    <motion.input
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0 }
                        }}
                        type="text"
                        name="name"
                        placeholder="Full name"
                        value={userdata.name}
                        onChange={handlechange}
                        className="w-full px-4 py-3 rounded-2xl bg-white border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:shadow-md transition"
                    />

                    {/* Email */}
                    <motion.input
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0 }
                        }}
                        type="email"
                        name="email"
                        placeholder="Email address"
                        value={userdata.email}
                        onChange={handlechange}
                        className="w-full px-4 py-3 rounded-2xl bg-white border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:shadow-md transition"
                    />

                    {/* Password */}
                    <motion.div
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0 }
                        }}
                        className="relative"
                    >
                        <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            placeholder="Password"
                            value={userdata.password}
                            onChange={handlechange}
                            className="w-full px-4 py-3 rounded-2xl bg-white border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:shadow-md transition"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                        >
                            {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                        </button>
                    </motion.div>

                    {/* Confirm Password */}
                    <motion.input
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0 }
                        }}
                        type="password"
                        name="confirmpassword"
                        placeholder="Confirm password"
                        value={userdata.confirmpassword}
                        onChange={handlechange}
                        className="w-full px-4 py-3 rounded-2xl bg-white border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:shadow-md transition"
                    />

                    {/* CTA */}
                    <motion.button
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0 }
                        }}
                        whileTap={{ scale: 0.96 }}
                        whileHover={{ scale: 1.01 }}
                        type="submit"
                        disabled={loading}
                        className={`w-full py-3 rounded-2xl font-medium text-white shadow-md transition ${loading
                                ? "bg-gray-400"
                                : "bg-green-600 hover:bg-green-700 shadow-green-200"
                            }`}
                    >
                        {loading ? "Creating..." : "Continue"}
                    </motion.button>
                </motion.form>

                {/* Footer */}
                <p className="text-center text-sm text-gray-500 mt-6">
                    Already have an account?{" "}
                    <Link to="/login" className="text-green-600 font-medium">
                        Log in
                    </Link>
                </p>

            </div>
        </section>
    );
};

export default RegisterUser;