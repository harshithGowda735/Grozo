import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMail, FiArrowLeft } from 'react-icons/fi';
import toast from 'react-hot-toast';
import Axios from '../utils/Axios';
import summaryapi from '../common/Summaryapi';

const ForgotPassword = () => {
    const [data, setData] = useState({
        email: "",
    });

    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!data.email) {
            toast.error("Please enter your email address");
            return;
        }

        setLoading(true);
        try {
            // Using the forgot_password endpoint from your summaryapi
            const response = await Axios({
                ...summaryapi.forgot_password,
                data: data
            });

            if (response.data.success) {
                toast.success("OTP sent successfully 🚀");
                // Navigate to verification and pass the email state so the next page knows who to verify
                navigate('/verification-otp', { state: data });
            } else {
                toast.error(response.data.message || "Failed to send OTP");
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Something went wrong ❌");
        } finally {
            setLoading(false);
        }
    };

    // Animation Variants
    const containerVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { 
            opacity: 1, 
            y: 0,
            transition: { staggerChildren: 0.1, duration: 0.5 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 10 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <section className="min-h-screen bg-[#f8fafc] flex items-center justify-center px-4 sm:px-6">
            <motion.div 
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="w-full max-w-md"
            >
                {/* Back Link */}
                <Link to="/login" className="inline-flex items-center text-sm text-gray-500 hover:text-green-600 mb-6 transition-colors group">
                    <FiArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" />
                    Back to login
                </Link>

                <div className="bg-white p-8 sm:p-10 rounded-[2rem] shadow-xl shadow-green-900/5 border border-gray-100">
                    <motion.div variants={itemVariants} className="mb-8">
                        <h1 className="text-3xl font-bold text-center text-gray-900 tracking-tight">
                            Forgot Password
                        </h1>
                        <p className="text-gray-500 mt-2 text-center">
                            Enter your email and we'll send you a 6-digit code to reset your password.
                        </p>
                    </motion.div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <motion.div variants={itemVariants}>
                            <label className="block text-sm font-semibold text-gray-700 mb-2 ml-1">
                                Email Address
                            </label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-green-600 transition-colors">
                                    <FiMail size={18} />
                                </div>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="name@example.com"
                                    value={data.email}
                                    onChange={handleChange}
                                    className="w-full pl-11 pr-4 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-green-500 focus:outline-none transition-all duration-300 shadow-sm"
                                />
                            </div>
                        </motion.div>

                        <motion.button
                            variants={itemVariants}
                            whileTap={{ scale: 0.98 }}
                            type="submit"
                            disabled={loading}
                            className={`w-full py-4 rounded-2xl font-bold text-white transition-all duration-300 shadow-lg 
                                ${loading 
                                    ? "bg-gray-400 cursor-not-allowed" 
                                    : "bg-green-600 hover:bg-green-700 shadow-green-200 active:transform active:scale-[0.99]"
                                }`}
                        >
                            {loading ? (
                                <span className="flex items-center justify-center">
                                    <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Sending...
                                </span>
                            ) : "Send OTP"}
                        </motion.button>
                    </form>

                    <motion.div variants={itemVariants} className="mt-8 text-center">
                        <p className="text-sm text-gray-500">
                            Remember your password?{" "}
                            <Link to="/login" className="text-green-600 font-bold hover:underline">
                                Log in
                            </Link>
                        </p>
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
};

export default ForgotPassword;