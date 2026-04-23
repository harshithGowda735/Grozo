import React from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

const UserMenu = () => {
    const user = useSelector(state => state.user)
    
    return (
        <div className='bg-white rounded-2xl'>
            <div className='flex items-center gap-3 mb-4 p-2 border-b border-gray-100'>
                <div className='w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold overflow-hidden'>
                    {user?.avatar ? (
                        <img src={user.avatar} alt="avatar" className='w-full h-full object-cover'/>
                    ) : (
                        user?.name?.charAt(0).toUpperCase() || "H"
                    )}
                </div>
                <div className='overflow-hidden'>
                    <h3 className='font-semibold text-gray-900 truncate'>{user?.name || "User"}</h3>
                    <p className='text-xs text-gray-500 truncate'>{user?.email || "Guest"}</p>
                </div>
            </div>

            <div className='flex flex-col text-sm'>
                <Link to="/my-account" className='p-2 hover:bg-green-50 rounded-lg transition-colors'>
                    My Account
                </Link>
                <Link to="/orders" className='p-2 hover:bg-green-50 rounded-lg transition-colors'>
                    My Orders
                </Link>
                <Link to="/address" className='p-2 hover:bg-green-50 rounded-lg transition-colors'>
                    Manage Address
                </Link>
            </div>
        </div>
    )
}

export default UserMenu