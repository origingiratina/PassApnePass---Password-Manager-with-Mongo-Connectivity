import React from 'react'

const Navbar = () => {
  return (
      <nav className='bg-black  '>
        <div className="mycontainer flex justify-between items-center px-10 h-10 text-white text-xl">

        <div className='logo font-bold '>Pass
          <span className='text-blue-800'>Apne</span>
          Pass</div>
        <button className='px-7'> <img src="/images/github.png" className='invert w-11'/></button>
        </div>
      </nav>
  )
}

export default Navbar
