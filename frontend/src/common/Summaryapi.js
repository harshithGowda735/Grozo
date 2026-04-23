export const baseurl = "http://localhost:3000"
const summaryapi = {
    baseurl: baseurl,
    registeruser:{
        url: "/api/user/register",
        method: "POST",
    },
    loginuser: {
        url: "/api/user/login",
        method: "POST",
    },
    forgot_password: {
        url: "/api/user/forgot-password",
        method: "PUT",
    },
    verify_forgot_password: {
        url: "/api/user/verify-forgot-password",
        method: "PUT",
    },

    reset_password: {
        url: "/api/user/reset-password",
        method: "PUT",
    },
    refresh_token: {
        url: "/api/user/refresh-token",
        method: "GET",
    },
    getLoginUserDetails: {
        url: "/api/user/user",
        method: "GET",
    }
}
 export default summaryapi