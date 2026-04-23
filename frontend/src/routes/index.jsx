import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Home from "../pages/Home";
import Searchpage from "../pages/Searchpage";
import Loginpage from "../pages/Loginpage";
import Registeruser from "../pages/Registeruser";
import Forgotpassword from "../pages/Forgotpassword";
import Otpverify from "../pages/Otpverify";
import Resetpassword from "../pages/Resetpassword";

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                path: "",
                element: <Home />,
            },
            {
                path: "search",
                element: <Searchpage />,
            },
            {
                path: "login",
                element: <Loginpage />,
            },
            {
                path: "register",
                element: <Registeruser />,
            },
            {
                path: "forgot-password",
                element: <Forgotpassword />,
            },
            {
                path:"verification-otp",
                element:<Otpverify />
            },
            {
                path:"reset-password",
                element:<Resetpassword />
            },
            {
                path: "my-account",
                element: <Home />, // Placeholder
            },
            {
                path: "orders",
                element: <Home />, // Placeholder
            },
            {
                path: "address",
                element: <Home />, // Placeholder
            }
            
        ],
    },
]);

export default router;