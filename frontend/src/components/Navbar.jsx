import React, { useContext, useState } from 'react'
import {assets} from '../assets/assets'
import { Link, NavLink } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';

const Navbar = () => {

    const [visible,setVisible] = useState(false);

    const {setShowSearch , getCartCount , navigate, token, setToken, setCartItems} = useContext(ShopContext);

    const logout = () => {
        navigate('/login')
        localStorage.removeItem('token')
        setToken('')
        setCartItems({})
    }

  return (
    <div className='flex items-center justify-between py-5 font-medium'>
      
       <Link to='/'>
        <svg viewBox="0 0 680 200" width="180" xmlns="http://www.w3.org/2000/svg" style={{border: 'none', outline: 'none'}}>
          <text x="340" y="100" fontFamily="Arial" fontSize="80" fontWeight="700" fill="#0a0a0a" textAnchor="middle" letterSpacing="10">LYRIQ</text>
          <rect x="125" y="118" width="6" height="20" fill="rgb(0, 0, 0)" rx="2"/>
          <rect x="139" y="113" width="6" height="25" fill="#000000" rx="2"/>
          <rect x="153" y="120" width="6" height="18" fill="#000000" rx="2"/>
          <rect x="167" y="108" width="6" height="30" fill="#000000" rx="2"/>
          <rect x="181" y="116" width="6" height="22" fill="#000000" rx="2"/>
          <rect x="195" y="111" width="6" height="27" fill="#e91e8c" rx="2"/>
          <rect x="209" y="121" width="6" height="17" fill="#e91e8c" rx="2"/>
          <rect x="223" y="108" width="6" height="32" fill="#555555" rx="2"/>
          <rect x="237" y="113" width="6" height="25" fill="#e91e8c" rx="2"/>
          <rect x="251" y="118" width="6" height="20" fill="#e91e8c" rx="2"/>
          <rect x="265" y="110" width="6" height="28" fill="#050405" rx="2"/>
          <rect x="279" y="115" width="6" height="23" fill="#000000" rx="2"/>
          <rect x="293" y="108" width="6" height="32" fill="#000000" rx="2"/>
          <rect x="307" y="112" width="6" height="26" fill="#e91e8c" rx="2"/>
          <rect x="321" y="119" width="6" height="19" fill="#000000" rx="2"/>
          <rect x="335" y="108" width="6" height="32" fill="#555555" rx="2"/>
          <rect x="349" y="114" width="6" height="24" fill="#e91e8c" rx="2"/>
          <rect x="363" y="109" width="6" height="29" fill="#000000" rx="2"/>
          <rect x="377" y="108" width="6" height="32" fill="#555555" rx="2"/>
          <rect x="391" y="117" width="6" height="21" fill="#010101" rx="2"/>
          <rect x="405" y="112" width="6" height="26" fill="#010101" rx="2"/>
          <rect x="419" y="108" width="6" height="32" fill="#000000" rx="2"/>
          <rect x="433" y="120" width="6" height="18" fill="#e91e8c" rx="2"/>
          <rect x="447" y="113" width="6" height="25" fill="#e91e8c" rx="2"/>
          <rect x="461" y="108" width="6" height="30" fill="#555555" rx="2"/>
          <rect x="475" y="116" width="6" height="22" fill="#e91e8c" rx="2"/>
          <rect x="489" y="111" width="6" height="27" fill="#e91e8c" rx="2"/>
          <rect x="503" y="121" width="6" height="17" fill="#000000" rx="2"/>
          <rect x="517" y="108" width="6" height="32" fill="#000000" rx="2"/>
          <rect x="531" y="114" width="6" height="24" fill="#060606" rx="2"/>
          <rect x="545" y="118" width="6" height="20" fill="#000000" rx="2"/>
          <rect x="559" y="110" width="6" height="28" fill="#000000" rx="2"/>
        </svg>
      </Link>

      <ul className='hidden sm:flex gap-5 text-sm text-gray-700'>
        
        <NavLink to='/' className='flex flex-col items-center gap-1'>
            <p>HOME</p>
            <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
        </NavLink>
        <NavLink to='/collection' className='flex flex-col items-center gap-1'>
            <p>COLLECTION</p>
            <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
        </NavLink>
        <NavLink to='/about' className='flex flex-col items-center gap-1'>
            <p>ABOUT</p>
            <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
        </NavLink>
        <NavLink to='/contact' className='flex flex-col items-center gap-1'>
            <p>CONTACT</p>
            <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
        </NavLink>

      </ul>

      <div className='flex items-center gap-6'>
            <img onClick={()=> { setShowSearch(true); navigate('/collection') }} src={assets.search_icon} className='w-5 cursor-pointer' alt="" />
            
            <div className='group relative'>
                <img onClick={()=> token ? null : navigate('/login') } className='w-5 cursor-pointer' src={assets.profile_icon} alt="" />
                {/* Dropdown Menu */}
                {token && 
                <div className='group-hover:block hidden absolute dropdown-menu right-0 pt-4'>
                    <div className='flex flex-col gap-2 w-36 py-3 px-5  bg-slate-100 text-gray-500 rounded'>
                        <p className='cursor-pointer hover:text-black'>My Profile</p>
                        <p onClick={()=>navigate('/orders')} className='cursor-pointer hover:text-black'>Orders</p>
                        <p onClick={logout} className='cursor-pointer hover:text-black'>Logout</p>
                    </div>
                </div>}
            </div> 
            <Link to='/cart' className='relative'>
                <img src={assets.cart_icon} className='w-5 min-w-5' alt="" />
                <p className='absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[8px]'>{getCartCount()}</p>
            </Link> 
            <img onClick={()=>setVisible(true)} src={assets.menu_icon} className='w-5 cursor-pointer sm:hidden' alt="" /> 
      </div>

        {/* Sidebar menu for small screens */}
        <div className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${visible ? 'w-full' : 'w-0'}`}>
                <div className='flex flex-col text-gray-600'>
                    <div onClick={()=>setVisible(false)} className='flex items-center gap-4 p-3 cursor-pointer'>
                        <img className='h-4 rotate-180' src={assets.dropdown_icon} alt="" />
                        <p>Back</p>
                    </div>
                    <NavLink onClick={()=>setVisible(false)} className='py-2 pl-6 border' to='/'>HOME</NavLink>
                    <NavLink onClick={()=>setVisible(false)} className='py-2 pl-6 border' to='/collection'>COLLECTION</NavLink>
                    <NavLink onClick={()=>setVisible(false)} className='py-2 pl-6 border' to='/about'>ABOUT</NavLink>
                    <NavLink onClick={()=>setVisible(false)} className='py-2 pl-6 border' to='/contact'>CONTACT</NavLink>
                </div>
        </div>

    </div>
  )
}

export default Navbar
