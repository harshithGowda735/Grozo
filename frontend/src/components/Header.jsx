import React, { useState } from "react";
import logo from "../assets/logo.png";
import { Link, useNavigate } from "react-router-dom";
import Search from "./Search";
import { FaRegUserCircle } from "react-icons/fa";
import { PiShoppingCartSimple } from "react-icons/pi";
import { GoTriangleUp, GoTriangleDown } from "react-icons/go";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../store/Userslice";
import UserMenu from "./UserMenu.jsx";

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // ✅ Redux user data
  const userData = useSelector((state) => state.user);

  // ✅ Local state for dropdown
  const [openUserMenu, setOpenUserMenu] = useState(false);

  const redirectToLoginPage = () => navigate("/login");

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 w-full">
      <div className="flex flex-col md:flex-row items-center px-4 py-2 md:h-24 gap-4">

        {/* Logo + Mobile Icon */}
        <div className="flex items-center justify-between w-full md:w-auto gap-4">
          <Link to="/" className="flex-shrink-0">
            <img
              src={logo}
              alt="logo"
              className="w-28 h-14 md:w-40 md:h-20 object-contain"
            />
          </Link>

          {/* Mobile Profile */}
          <div className="flex md:hidden items-center">
            {userData.loading ? (
              <div className="w-8 h-8 bg-gray-100 animate-pulse rounded-full"></div>
            ) : userData?._id ? (
              <button onClick={() => setOpenUserMenu((prev) => !prev)}>
                <FaRegUserCircle size={32} />
              </button>
            ) : (
              <button onClick={redirectToLoginPage}>
                <FaRegUserCircle size={32} />
              </button>
            )}
          </div>
        </div>

        {/* Search */}
        <div className="w-full md:flex-1 md:max-w-xl mx-auto">
          <Search />
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6 font-medium text-gray-700">

          {/* ✅ User Condition */}
          {userData.loading ? (
             <div className="w-20 h-8 bg-gray-100 animate-pulse rounded-full"></div>
          ) : userData?._id ? (
            <div className="relative">
              
              {/* Account Button */}
              <div
                onClick={() => setOpenUserMenu((prev) => !prev)}
                className="flex items-center gap-1 cursor-pointer"
              >
                <p>Account</p>
                {openUserMenu ? (
                  <GoTriangleUp size={20} />
                ) : (
                  <GoTriangleDown size={20} />
                )}
              </div>

              {/* Dropdown */}
              {openUserMenu && (
                <div className="absolute right-0 mt-2 w-40 bg-white shadow-md rounded-md p-2">
                 <div className="mb-1 border-b border-gray-100 pb-1">
                    <UserMenu/>
                 </div>
                  <div
                    className="cursor-pointer hover:bg-gray-100 p-2 rounded text-red-500 font-medium"
                    onClick={() => {
                      localStorage.removeItem("accessToken");
                      localStorage.removeItem("refreshToken");
                      dispatch(logout());
                      navigate("/login");
                    }}
                  >
                    Logout
                  </div>
                </div>
              )}
            </div>
          ) : (
            // ❌ If NOT logged in
            <button
              onClick={redirectToLoginPage}
              className="relative overflow-hidden group py-2"
            >
              Login
            </button>
          )}

          {/* Cart */}
          <button className="flex items-center gap-2 bg-green-600 text-white px-6 py-2.5 rounded-full hover:bg-green-700">
            My Cart
            <PiShoppingCartSimple className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;