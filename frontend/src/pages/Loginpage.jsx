import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiEye, FiEyeOff } from 'react-icons/fi'
import toast from 'react-hot-toast'
import Axios from '../utils/Axios'
import summaryapi from '../common/Summaryapi'
import { useDispatch } from 'react-redux'
import { setUserDetails } from '../store/Userslice'

const Loginpage = () => {
    const [logindata, setlogindata] = useState({
        email: "",
        password: ""
    })

    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()
    const dispatch = useDispatch()

    const handlechange = (e) => {
        setlogindata({ ...logindata, [e.target.name]: e.target.value })
    }

    const handlesubmit = async (e) => {
        e.preventDefault()

        if (!logindata.email || !logindata.password) {
            toast.error("All fields are required")
            return
        }
        setLoading(true)
        try {
            const res = await Axios.post(summaryapi.loginuser.url, logindata)
            
            if (res.data.error) {
                toast.error(res.data.message || "Login Failed ❌")
                return
            }

            if(res.data.success){
                // Notice we access res.data.data.accessToken
                localStorage.setItem("accessToken",res.data.data.accessToken)
                localStorage.setItem("refreshToken",res.data.data.refreshToken)
                dispatch(setUserDetails(res.data.data.user))
                toast.success(res.data.message || "Login Successful 🚀")
                navigate('/')
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Login Failed ❌")
        } finally {
            setLoading(false)
        }
    }

    return (
        <section className="min-h-screen bg-gradient-to-br from-white to-green-50 flex items-center justify-center px-4">

            <div className="w-full max-w-sm">

                {/* 🔥 Greeting */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-8"
                >
                    <h1 className="text-3xl font-semibold text-gray-900">
                        Welcome back to <span className="text-green-600">Grozo</span>
                    </h1>
                    <p className="text-gray-500 text-sm mt-2">
                        Login to continue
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
                            transition: { staggerChildren: 0.15 }
                        }
                    }}
                    className="space-y-4"
                >

                    {/* Email */}
                    <motion.input
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0 }
                        }}
                        type="email"
                        name="email"
                        placeholder="Email address"
                        value={logindata.email}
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
                            value={logindata.password}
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
                        <Link to="/forgot-password" className="text-green-600 text-sm mt-2 block text-right">
                            Forgot Password?
                        </Link>
                    </motion.div>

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
                        {loading ? "Logging in..." : "Continue"}
                    </motion.button>
                </motion.form>

                {/* Footer */}
                <p className="text-center text-sm text-gray-500 mt-6">
                    Don’t have an account?{" "}
                    <Link to="/register" className="text-green-600 font-medium">
                        Sign up
                    </Link>
                </p>

            </div>
        </section>
    )
}

export default Loginpage