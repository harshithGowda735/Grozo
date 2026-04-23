import { Router } from "express";
import { loginController, logoutController, registerUser, uploadUserAvatar, verifyEmailController, updateUserController, forgotPasswordController, verifyForgotPasswordOtpController, resetPasswordController, refreshToken, getLoginUserDetails } from "../controllers/usercontroller.js";
import Auth from "../middleware/Auth.js";
import upload from "../middleware/multer.js";
const router = Router();

router.post("/register",registerUser);
router.post("/verify-email" , verifyEmailController);
router.post("/login" , loginController);
router.get("/logout" , Auth ,logoutController);
router.put("/upload-avatar",Auth,upload.single("avatar"),uploadUserAvatar);
router.put("/update-user",Auth,updateUserController);
router.put("/forgot-password",forgotPasswordController);
router.put("/verify-forgot-password",verifyForgotPasswordOtpController);
router.put("/reset-password",resetPasswordController);
router.get("/refresh-token",refreshToken);
router.get("/user",Auth,getLoginUserDetails);

export default router;