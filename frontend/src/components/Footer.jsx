import React from 'react'
import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <div>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>

        <div>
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
            <p className='w-full md:w-2/3 text-gray-600'>
            Lyriq is a music-inspired clothing brand. We put the lyrics you love on fabric you wear. Every piece tells a story.
            </p>
        </div>

        <div>
            <p className='text-xl font-medium mb-5'>COMPANY</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li>Home</li>
                <li>About us</li>
                <li>Delivery</li>
                <li>Privacy policy</li>
            </ul>
        </div>

        <div>
            <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                 <li>8975375XXXX </li>
            <li>yesanmol29@gmail.com</li>
            </ul>
        </div>

      </div>

        <div>
            <hr />
             <p className='py-5 text-sm text-center'>Copyright 2024 © Lyriq - All Rights Reserved.</p>
        </div>

    </div>
  )
}

export default Footer
