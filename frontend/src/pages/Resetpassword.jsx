import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { IoLockClosedOutline, IoArrowBackOutline } from 'react-icons/io5'
import { FiEye, FiEyeOff } from 'react-icons/fi'
import toast from 'react-hot-toast'
import Axios from '../utils/Axios'
import SummaryApi from '../common/Summaryapi'

const Resetpassword = () => {
    const [data, setData] = useState({
        email: '',
        newpassword: '',
        confirmpassword: ''
    })
    const [showNewPassword, setShowNewPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [loading, setLoading] = useState(false)

    const location = useLocation()
    const navigate = useNavigate()

    useEffect(() => {
        if (!location?.state?.email) {
            navigate('/forgot-password')
            return
        }
        setData(prev => ({ ...prev, email: location.state.email }))
    }, [location, navigate])

    const handleChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value })
    }

    const getPasswordStrength = (password) => {
        if (!password) return { label: '', color: '', width: '0%' }
        let score = 0
        if (password.length >= 8) score++
        if (/[A-Z]/.test(password)) score++
        if (/[0-9]/.test(password)) score++
        if (/[^A-Za-z0-9]/.test(password)) score++

        if (score <= 1) return { label: 'Weak', color: 'bg-red-500', width: '25%' }
        if (score === 2) return { label: 'Fair', color: 'bg-yellow-500', width: '50%' }
        if (score === 3) return { label: 'Good', color: 'bg-blue-500', width: '75%' }
        return { label: 'Strong', color: 'bg-green-500', width: '100%' }
    }

    const strength = getPasswordStrength(data.newpassword)
    const passwordsMatch = data.newpassword && data.confirmpassword && data.newpassword === data.confirmpassword
    const passwordsMismatch = data.confirmpassword && data.newpassword !== data.confirmpassword
    const isValid = data.newpassword.length >= 6 && passwordsMatch

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!data.newpassword || !data.confirmpassword) {
            toast.error('Please fill in all fields')
            return
        }

        if (data.newpassword !== data.confirmpassword) {
            toast.error('Passwords do not match')
            return
        }

        if (data.newpassword.length < 6) {
            toast.error('Password must be at least 6 characters')
            return
        }

        setLoading(true)
        try {
            const response = await Axios({
                ...SummaryApi.reset_password,
                data: {
                    email: data.email,
                    newpassword: data.newpassword,
                    confirmpassword: data.confirmpassword
                }
            })

            if (response.data.success) {
                toast.success('Password reset successfully')
                navigate('/login')
            } else {
                toast.error(response.data.message || 'Failed to reset password')
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Something went wrong')
        } finally {
            setLoading(false)
        }
    }

    const containerVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, staggerChildren: 0.1 }
        }
    }

    const itemVariants = {
        hidden: { opacity: 0, y: 10 },
        visible: { opacity: 1, y: 0 }
    }

    return (
        <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center p-4 sm:p-6">
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="w-full max-w-md"
            >
                <Link
                    to="/verification-otp"
                    state={{ email: data.email }}
                    className="group mb-6 inline-flex items-center text-sm font-medium text-gray-500 hover:text-green-600 transition-colors"
                >
                    <IoArrowBackOutline className="mr-2 group-hover:-translate-x-1 transition-transform" />
                    Back
                </Link>

                <div className="bg-white rounded-[2.5rem] p-8 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-gray-100">
                    <motion.div variants={itemVariants} className="text-center mb-10">
                        <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                            <IoLockClosedOutline className="text-green-600 text-3xl" />
                        </div>
                        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                            Reset Password
                        </h1>
                        <p className="mt-2 text-gray-500 text-sm sm:text-base">
                            Create a new password for<br />
                            <span className="font-semibold text-gray-700">{data.email}</span>
                        </p>
                    </motion.div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* New Password */}
                        <motion.div variants={itemVariants}>
                            <label className="block text-sm font-semibold text-gray-700 mb-2 ml-1">
                                New Password
                            </label>
                            <div className="relative group">
                                <input
                                    type={showNewPassword ? 'text' : 'password'}
                                    name="newpassword"
                                    placeholder="Enter new password"
                                    value={data.newpassword}
                                    onChange={handleChange}
                                    className="w-full px-4 py-4 pr-12 rounded-2xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-green-500 focus:outline-none transition-all duration-300 shadow-sm text-gray-900"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowNewPassword(!showNewPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    {showNewPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                                </button>
                            </div>
                            {/* Password Strength */}
                            {data.newpassword && (
                                <div className="mt-3 px-1">
                                    <div className="flex items-center justify-between mb-1.5">
                                        <span className="text-xs font-medium text-gray-500">Strength</span>
                                        <span className={`text-xs font-semibold ${strength.color.replace('bg-', 'text-')}`}>
                                            {strength.label}
                                        </span>
                                    </div>
                                    <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: strength.width }}
                                            transition={{ duration: 0.3 }}
                                            className={`h-full rounded-full ${strength.color}`}
                                        />
                                    </div>
                                </div>
                            )}
                        </motion.div>

                        {/* Confirm Password */}
                        <motion.div variants={itemVariants}>
                            <label className="block text-sm font-semibold text-gray-700 mb-2 ml-1">
                                Confirm Password
                            </label>
                            <div className="relative group">
                                <input
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    name="confirmpassword"
                                    placeholder="Confirm new password"
                                    value={data.confirmpassword}
                                    onChange={handleChange}
                                    className={`w-full px-4 py-4 pr-12 rounded-2xl bg-gray-50 border-2 focus:bg-white focus:outline-none transition-all duration-300 shadow-sm text-gray-900
                                        ${passwordsMismatch
                                            ? 'border-red-400 focus:border-red-500'
                                            : passwordsMatch
                                                ? 'border-green-400 focus:border-green-500'
                                                : 'border-transparent focus:border-green-500'
                                        }`}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    {showConfirmPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                                </button>
                            </div>
                            {passwordsMismatch && (
                                <p className="mt-1.5 ml-1 text-xs text-red-500 font-medium">
                                    Passwords do not match
                                </p>
                            )}
                            {passwordsMatch && (
                                <p className="mt-1.5 ml-1 text-xs text-green-600 font-medium">
                                    Passwords match
                                </p>
                            )}
                        </motion.div>

                        {/* Submit */}
                        <motion.button
                            variants={itemVariants}
                            whileTap={{ scale: 0.98 }}
                            type="submit"
                            disabled={!isValid || loading}
                            className={`w-full py-4 rounded-2xl font-bold text-lg shadow-xl transition-all duration-300
                                ${isValid && !loading
                                    ? 'bg-green-600 text-white hover:bg-green-700 shadow-green-200 active:scale-[0.98]'
                                    : 'bg-gray-100 text-gray-400 cursor-not-allowed shadow-none'
                                }`}
                        >
                            {loading ? (
                                <span className="flex items-center justify-center">
                                    <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Resetting...
                                </span>
                            ) : 'Reset Password'}
                        </motion.button>
                    </form>

                    <div className="mt-8 text-center">
                        <p className="text-sm text-gray-500">
                            Remember your password?{' '}
                            <Link to="/login" className="font-bold text-green-600 hover:underline">
                                Log in
                            </Link>
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}

export default Resetpassword
