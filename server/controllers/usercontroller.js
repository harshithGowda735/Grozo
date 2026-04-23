import { User } from "../models/Usermodel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import sendEmail from "../config/sendemail.js";
import verifyEmailTemplate from "../utils/verifyEmailTemplate.js";
import forgotPasswordTemplate from "../utils/forgotPasswordTemplate.js";
import generateAccessToken from "../utils/generateAccessToken.js";
import generateRefreshToken from "../utils/generateRefreshToken.js";
import uploadImageCloudinary from "../utils/uploadImageCloudinary.js";
import generateOtp from "../utils/generateOtp.js";
//  register user controller api 
export async function registerUser(req, res) {
    try {
        const { name, email, password } = req.body || {}

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "provide email, name, password",
                error: true,
                success: false
            })
        }

        const user = await User.findOne({ email })

        if (user) {
            return res.json({
                message: "Already register email",
                error: true,
                success: false
            })
        }

        const salt = await bcrypt.genSalt(10)
        const hashPassword = await bcrypt.hash(password, salt)

        const payload = {
            name,
            email,
            password: hashPassword
        }

        const newUser = new User(payload)
        const save = await newUser.save()

        // verification URL using user id
        const VerifyEmailUrl = `${process.env.FRONTEND_URL}/verify-email?code=${save._id}`

        await sendEmail({
            sendTo: email,
            subject: "Verify email from Grozo",
            html: verifyEmailTemplate({
                name,
                url: VerifyEmailUrl
            })
        })

        return res.json({
            message: "User register successfully",
            error: false,
            success: true,
            data: save
        })

    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}
// verifying the email api 
export async function verifyEmailController(request, response) {
    try {
        const { code } = request.body

        const user = await User.findOne({ _id: code })

        if (!user) {
            return response.status(400).json({
                message: "Invalid code",
                error: true,
                success: false
            })
        }

        const updateUser = await User.updateOne({ _id: code }, {
            verify_email: true
        })

        return response.json({
            message: "Verify email done",
            success: true,
            error: false
        })
    } catch (error) {
        return response.status(500).json({
            message: error.message || error,
            error: true,
            success: true
        })
    }
}

// login controller 
export async function loginController(req, res) {
    try {
        const { email, password } = req.body || {}

        if (!email || !password) {
            return res.status(400).json({
                message: "provide email and password",
                error: true,
                success: false
            })
        }

        const user = await User.findOne({ email })

        if (!user) {
            return res.status(400).json({
                message: "user not registered",
                error: true,
                success: false
            })
        }
        if (user.status !== "Active") {
            return res.status(400).json({
                message: "Contact to Admin",
                error: true,
                success: false
            })
        }

        const isPasswordValid = await bcrypt.compare(password, user.password)

        if (!isPasswordValid) {
            return res.status(400).json({
                message: "Invalid password",
                error: true,
                success: false
            })
        }

        // access and refresh token
        const accessToken = await generateAccessToken(user._id)
        const refreshToken = await generateRefreshToken(user._id)

        const updateRefreshToken = await User.updateOne({ _id: user._id }, {
            refreshToken: refreshToken
        })

        const cookieOption = {
            httpOnly: true,
            secure: true,
            sameSite: "None",
            maxAge: 30 * 24 * 60 * 60 * 1000 // 30 days
        }
        res.cookie("accessToken", accessToken, cookieOption)
        res.cookie("refreshToken", refreshToken, cookieOption)
        return res.json({
            message: "Login successful",
            error: false,
            success: true,
            data: {
                accessToken,
                refreshToken,
                user
            }
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}


//logout controller 
export async function logoutController(req, res) {
    try {
        const userId = req.userId // from auth middleware

        const cookieOption = {
            httpOnly: true,
            secure: true,
            sameSite: "None",
        }

        res.clearCookie("accessToken", cookieOption)
        res.clearCookie("refreshToken", cookieOption)

        const removeRefreshToken = await User.findByIdAndUpdate(userId, {
            refreshToken: ""
        })

        return res.json({
            message: "Logout successful",
            error: false,
            success: true
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

//upload user avatar
export async function uploadUserAvatar(req, res) {
    try {
        const userId = req.userId // from auth middleware
        const image = req.file // from multer middleware

        if (!image) {
            return res.status(400).json({
                message: "Please upload a image",
                error: true,
                success: false
            })
        }

        const uploadImage = await uploadImageCloudinary(image)

        const updateAvatar = await User.findByIdAndUpdate(userId, {
            avatar: uploadImage.secure_url
        })

        return res.json({
            message: "Avatar uploaded successfully",
            error: false,
            success: true,
            data: uploadImage
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

//update user controller
export async function updateUserController(req, res) {
    try {
        const userId = req.userId // from auth middleware
        let { name, email, password, phone, newpassword } = req.body || {}
        if (password || newpassword) {
            const salt = await bcrypt.genSalt(10)
            password = await bcrypt.hash(password || newpassword, salt)
        }

        if (!name && !email && !password && !phone) {
            return res.status(400).json({
                message: "Please provide name or email",
                error: true,
                success: false
            })
        }

        const updateData = {}
        if (name) updateData.name = name
        if (email) updateData.email = email
        if (password) updateData.password = password
        if (phone) updateData.phone = phone

        const updateUserData = await User.findByIdAndUpdate(userId, updateData, { new: true })

        return res.json({
            message: "User updated successfully",
            error: false,
            success: true,
            data: updateUserData
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

//forgot password controller
export async function forgotPasswordController(req, res) {
    try {
        const { email } = req.body || {}
        if (!email) {
            return res.status(400).json({
                message: "Please provide email",
                error: true,
                success: false
            })
        }
        const user = await User.findOne({ email })
        if (!user) {
            return res.json({
                message: "user not registered",
                error: true,
                success: false
            })
        }
        const otp = generateOtp()
        const expireOtp = new Date(Date.now() + 10 * 60 * 1000) // 10 minutes

        const updateOtp = await User.updateOne({ _id: user._id }, {
            forgot_password_otp: otp,
            forgot_password_expiry: expireOtp
        })

        await sendEmail({
            sendTo: email,
            subject: "Forgot password from Grozo",
            html: forgotPasswordTemplate({
                name: user.name,
                otp: otp
            })
        })
        return res.json({
            message: "Forgot password email sent successfully",
            error: false,
            success: true,
            data: updateOtp // Added for debugging
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

//verify forgot password otp controller
export async function verifyForgotPasswordOtpController(req, res) {
    try {
        const { email, otp } = req.body || {}
        if (!email || !otp) {
            return res.status(400).json({
                message: "Please provide email and otp",
                error: true,
                success: false
            })
        }
        const user = await User.findOne({ email })
        if (!user) {
            return res.json({
                message: "user not registered",
                error: true,
                success: false
            })
        }
        if (user.forgot_password_otp !== otp) {
            return res.json({
                message: "Invalid otp",
                error: true,
                success: false
            })
        }
        if (user.forgot_password_expiry < Date.now()) {
            return res.json({
                message: "Otp expired",
                error: true,
                success: false
            })
        }
        return res.json({
            message: "Otp verified successfully",
            error: false,
            success: true
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

//reset password controller
export async function resetPasswordController(req, res) {
    try {
        const { email, newpassword, confirmpassword } = req.body || {}
        if (!email || !newpassword || !confirmpassword) {
            return res.status(400).json({
                message: "Please provide email, newpassword and confirmpassword",
                error: true,
                success: false
            })
        }
        if (newpassword !== confirmpassword) {
            return res.json({
                message: "Passwords do not match",
                error: true,
                success: false
            })
        }
        const user = await User.findOne({ email })
        if (!user) {
            return res.json({
                message: "user not registered",
                error: true,
                success: false
            })
        }

        const salt = await bcrypt.genSalt(10)
        const hashPassword = await bcrypt.hash(newpassword, salt)
        const updatePassword = await User.findByIdAndUpdate(user._id, {
            password: hashPassword,
            forgot_password_otp: null,
            forgot_password_expiry: null
        })

        return res.json({
            message: "Password reset successfully",
            error: false,
            success: true,
            data: updatePassword // Added for debugging
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

// refresh token controller
export async function refreshToken(request, response) {
    try {
        const refreshToken = request.cookies.refreshToken || request?.headers?.authorization?.split(" ")[1]  /// [ Bearer token]

        if (!refreshToken) {
            return response.status(401).json({
                message: "Invalid token",
                error: true,
                success: false
            })
        }

        const verifyToken = await jwt.verify(refreshToken, process.env.SECRET_KEY_REFRESH_TOKEN)

        if (!verifyToken) {
            return response.status(401).json({
                message: "token is expired",
                error: true,
                success: false
            })
        }

        const userId = verifyToken?.id

        const newAccessToken = await generateAccessToken(userId)

        const cookiesOption = {
            httpOnly: true,
            secure: true,
            sameSite: "None",
            maxAge: 30 * 24 * 60 * 60 * 1000 // 30 days
        }

        response.cookie('accessToken', newAccessToken, cookiesOption)

        return response.json({
            message: "New Access token generated",
            error: false,
            success: true,
            data: {
                accessToken: newAccessToken
            }
        })


    } catch (error) {
        return response.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}
// get login user details controller
export async function getLoginUserDetails(request, response) {
    try {
        const userId = request.userId // from auth middleware

        const user = await User.findById(userId).select("-password , -refreshToken")

        return response.json({
            message: "User details fetched successfully",
            error: false,
            success: true,
            data: user
        })
    } catch (error) {
        return response.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}
//