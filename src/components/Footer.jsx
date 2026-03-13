import React from 'react'
import { FaOpencart } from "react-icons/fa6";
import { FaArrowRight } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa";
import { FaPhone } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa6";
const Footer = () => {
  return (
   <>
   <div className='bg-blue-800 flex justify-around'>
<div>
    <h1 className='flex gap-3 text-3xl text-blue-300  mt-10 '><FaOpencart />  DummyCart</h1>
    <h2 className='text-white text-lg'>
        Designed and built with all the love in <br /> the world by the Luminar team with <br />the help of our Contributors
    </h2>
    <h2 className='text-white text-lg'>
        Code licensed Luminar, docs CC BY <br /> 3.0
    </h2>
    <h2 className='text-white text-lg mb-5'>
        Currently V5.3.2.0
    </h2>
</div>

<div className='mt-10'>
    <h1 className='text-white text-xl'>Links</h1>
    <h2 className='text-white text-lg'>Home</h2>
    <h2 className='text-white text-lg'>Wishlist</h2>
    <h2 className='text-white text-lg'>Cart</h2>
</div>

<div className='text-white text-lg mt-10'>
    <h1 className=' text-xl'>Guides</h1>
    <h2>React</h2>
    <h2>React Router</h2>
    <h2>Tailwind css</h2>
</div>

<div className='text-white text-lg mt-10'>
    <h1 className='text-xl text-blue-300'>Contact</h1>
   <div className='flex'>
     <input className='border-2 border-amber-50 p-2 px-3' type="text" placeholder='Enter Your Email' />
   <h3 className='border-2  border-amber-50 p-3'><FaArrowRight /></h3>
   </div>
   <div className='flex gap-3 mt-2 text-xl'>
<h2><FaXTwitter /></h2>
<h2><FaInstagram /></h2>
<h2><FaFacebook /></h2>
<h2><FaLinkedin /></h2>
<h2> <FaGithub /></h2>
<h2> <FaPhone /></h2>
   </div>
</div>
   </div>
   </>
  )
}

export default Footer