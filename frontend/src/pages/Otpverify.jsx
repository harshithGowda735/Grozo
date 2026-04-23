import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import Axios from '../utils/Axios';
import SummaryApi from '../common/Summaryapi';
import AxiosToastError from '../utils/AxiosToastError';
import { IoShieldCheckmarkOutline, IoArrowBackOutline } from "react-icons/io5";

const OtpVerification = () => {
    const [data, setData] = useState(["", "", "", "", "", ""]);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const inputRef = useRef([]);
    const location = useLocation();

    useEffect(() => {
        if (!location?.state?.email) {
            navigate("/forgot-password");
        }
    }, [location, navigate]);

    const isComplete = data.every(el => el !== "");

    const handleChange = (value, index) => {
        if (isNaN(value)) return; // Only allow numbers
        
        const newData = [...data];
        newData[index] = value.slice(-1); 
        setData(newData);

        if (value && index < 5) {
            inputRef.current[index + 1].focus();
        }
    };

    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace" && !data[index] && index > 0) {
            inputRef.current[index - 1].focus();
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await Axios({
                ...SummaryApi.verify_forgot_password,
                data: {
                    otp: data.join(""),
                    email: location?.state?.email
                }
            });

            if (response.data.error) {
                toast.error(response.data.message);
            }

            if (response.data.success) {
                toast.success(response.data.message);
                setData(["", "", "", "", "", ""]);
                navigate("/reset-password", {
                    state: {
                        data: response.data,
                        email: location?.state?.email
                    }
                });
            }
        } catch (error) {
            AxiosToastError(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#fcfdfc] flex items-center justify-center p-4 sm:p-6">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md"
            >
                <Link to="/forgot-password" className="group mb-6 inline-flex items-center text-sm font-medium text-gray-500 hover:text-green-600 transition-colors">
                    <IoArrowBackOutline className="mr-2 group-hover:-translate-x-1 transition-transform" />
                    Back
                </Link>

                <div className="bg-white rounded-[2.5rem] p-8 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-gray-100">
                    <div className="text-center mb-10">
                        <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                            <IoShieldCheckmarkOutline className="text-green-600 text-3xl" />
                        </div>
                        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Verify OTP</h1>
                        <p className="mt-2 text-gray-500 text-sm sm:text-base">
                            We've sent a code to <br />
                            <span className="font-semibold text-gray-700">{location?.state?.email}</span>
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="flex justify-between gap-2 sm:gap-3">
                            {data.map((element, index) => (
                                <input
                                    key={"otp" + index}
                                    type="text"
                                    ref={(ref) => (inputRef.current[index] = ref)}
                                    value={data[index]}
                                    maxLength={1}
                                    inputMode="numeric"
                                    onChange={(e) => handleChange(e.target.value, index)}
                                    onKeyDown={(e) => handleKeyDown(e, index)}
                                    // UPDATED CLASSES BELOW FOR VISIBILITY
                                    className="w-full h-12 sm:h-16 text-center text-2xl font-bold rounded-xl 
                                               bg-gray-50 border-2 border-gray-200 
                                               focus:border-green-500 focus:bg-white focus:outline-none 
                                               focus:ring-4 focus:ring-green-500/10 transition-all duration-200 
                                               text-gray-900 shadow-sm"
                                />
                            ))}
                        </div>

                        <button
                            type="submit"
                            disabled={!isComplete || loading}
                            className={`w-full py-4 rounded-2xl font-bold text-lg shadow-xl transition-all duration-300
                                ${isComplete && !loading 
                                    ? "bg-green-600 text-white hover:bg-green-700 shadow-green-200 active:scale-[0.98]" 
                                    : "bg-gray-100 text-gray-400 cursor-not-allowed shadow-none"
                                }`}
                        >
                            {loading ? "Verifying..." : "Verify OTP"}
                        </button>
                    </form>

                    <div className="mt-8 text-center">
                        <p className="text-sm text-gray-500">
                            Already have an account?{' '}
                            <Link to="/login" className="font-bold text-green-600 hover:underline">
                                Login
                            </Link>
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default OtpVerification;