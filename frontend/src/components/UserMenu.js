import React from 'react'

const UserMenu = () => {
  return (
    <div className='bg-white p-4 rounded-2xl shadow-sm'>
        <div className='flex items-center gap-3 mb-4'>
            <div className='w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold'>
                H
            </div>
            <div>
                <h3 className='font-semibold text-gray-900'>Harshith</h3>
                <p className='text-sm text-gray-500'>[EMAIL_ADDRESS]</p>
            </div>
        </div>
    </div>
  )
}

export default UserMenu