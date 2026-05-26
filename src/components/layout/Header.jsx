import React, { useEffect, useState } from 'react'
import logo from '../../assets/img/logo.png'
import logoDark from '../../assets/img/logoDark.png'
import { SearchBar } from '../ui/SearchBar'
import { Heart, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useNavigate } from 'react-router-dom';



export const Header = () => {
  const [isOpen,setIsOpen]=useState(false);
  const navigate=useNavigate();

  const {dark,toggleTheme} = useTheme()
  return (
    <div className='border-b border-gray-500'>
      
    
    <div className='flex justify-between items-center w-full h-16 md:h-24 border-b border-gray-400  md:border-0 mx-auto px-5'>


      <div className='md:hidden' onClick={()=>setIsOpen(prev=>!prev)}>
        {isOpen?<X  size={23}/>:<Menu size={23} />}
      </div>
      <div className={`border-r border-gray-300  h-screen bg-white dark:bg-gray-800 z-50 ease-in-out duration-300 ${isOpen ? "fixed top-16 left-0 w-[40%]" : "fixed right-full " }`}>
          <div className='p-4 border-b border-gray-300'>Conatact us</div>
          <div className='p-4 border-b border-gray-300'>help</div>
          <div className='p-4 border-b border-gray-300'>feedback</div>
          <div className='p-4 border-b border-gray-300'>settings</div>
      </div>
      <div onClick={()=>navigate("/")} className='cursor-pointer'>
        {dark?<img src={logoDark} alt="logo" className='w-23 ' />:<img src={logo} alt="logo" className='w-23 ' />}
      </div>

      <div className='hidden md:flex items-center border rounded-lg overflow-hidden w-1/2'>
        <SearchBar />
      </div>

   
      <button className='flex justify-between items-center md:border-2 p-2 rounded-md cursor-pointer' onClick={toggleTheme}>
      {dark?<Sun  />:<Moon size={23}  strokeWidth={1.25} /> }<p className='hidden md:block px-2 min-w-8'>{dark?"Light":"Dark"}  mode</p>
      </button>
    </div>

    <div className='flex justify-center items-center border border-gray-700 mx-2 md:hidden'>
    <SearchBar />  
    </div>
    </div>
  )
}
