import React from 'react'
const Navbar = () => {
  return (
    <nav className='flex justify-around items-center bg-black text-white h-10'>
        <div className='font-mono font-extrabold border-2 rounded-full w-20 text-center'>iTask</div>
    <ul className='flex gap-10'>
        <li className='cursor-pointer hover:text-green-500 hover:underline  hover:font-bold transition-all'><a href="index.html">Home</a></li>
        <li className='cursor-pointer hover:text-green-500 hover:underline hover:font-bold transition-all'><a href="#">Your Task</a></li>
      </ul>
    
    </nav>
  )
}

export default Navbar
