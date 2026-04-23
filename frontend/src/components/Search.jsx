import React from 'react';
import { CiSearch } from "react-icons/ci";
import { TypeAnimation } from 'react-type-animation';
import { useNavigate } from 'react-router-dom';

const Search = () => {
    const navigate = useNavigate();
    const handleInputClick = () => {
        navigate('/search');
    }

  return (
    <div className='relative flex items-center w-full bg-gray-100 rounded-xl px-4 py-2.5 md:py-3 border border-transparent focus-within:border-green-500 focus-within:bg-white focus-within:shadow-md transition-all'>
      
      <CiSearch className='text-gray-500 text-xl md:text-2xl mr-2 flex-shrink-0' />

      {/* Fix 2: Added an ID to make targeting the animation container safer than 'previousSibling' */}
      <div id="animation-wrapper" className='text-gray-400 text-sm md:text-base font-medium overflow-hidden whitespace-nowrap pointer-events-none'>
        <TypeAnimation
          sequence={[
            'Search "Milk"', 1500,
            'Search "Paneer"', 1500,
            'Search "Bread & Eggs"', 1500,
            'Search "Cold Drinks"', 1500,
            'Search "Atta & Dal"', 1500,
            'Search "Fresh Fruits"', 1500,
            'Search "Instant Noodles"', 1500,
            'Search "Cleaning Supplies"', 1500,
            'Search "Snacks & Chips"', 1500,
            'Search "Ice Cream"', 1500,
          ]}
          wrapper="span"
          speed={60}
          repeat={Infinity}
          cursor={true}
        />
      </div>

      <input 
        type='text' 
        onClick={handleInputClick} // Fix 3: Click now works because input is on top
        className='absolute inset-0 w-full h-full bg-transparent px-10 outline-none text-gray-800 placeholder-transparent focus:placeholder-gray-400 cursor-pointer'
        onChange={(e) => {
          // Fix 4: Safer DOM targeting
          const wrapper = document.getElementById('animation-wrapper');
          if (e.target.value.length > 0) {
            wrapper.style.display = 'none';
          } else {
            wrapper.style.display = 'inline-block';
          }
        }}
      />
    </div>
  );
};

export default Search;