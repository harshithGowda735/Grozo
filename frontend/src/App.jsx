import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import { Toaster } from 'react-hot-toast';
import getUserDetails from './utils/Fetchuserdetails';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { setUserDetails, logout, setLoading } from './store/Userslice';

const App = () => {
  const dispatch = useDispatch();
  const fetchUser = async () => {
    dispatch(setLoading(true));
    try {
      const accessToken = localStorage.getItem("accessToken");
      if (accessToken) {
        const userDetails = await getUserDetails();
        if (userDetails) {
          dispatch(setUserDetails(userDetails));
        } else {
          // If fetch fails (maybe server is down), just logout of state, don't wipe tokens
          dispatch(logout());
        }
      } else {
        dispatch(logout());
      }
    } catch (error) {
      console.error("Fetch user error", error);
    } finally {
      dispatch(setLoading(false));
    }
  }
  useEffect(() => {
    fetchUser();
  }, [])
  return (
   <>
   <Toaster/>
   <Header/>
   <main className='min-h-[calc(100vh-120px)]'>
    <Outlet/>
   </main>
   <Footer/>
   </>
  )
}

export default App