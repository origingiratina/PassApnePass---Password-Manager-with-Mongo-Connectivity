import React from 'react'

const Footer = () => {
  return (
    <div className=' text-white w-full flex flex-col items-center justify-center bg-[radial-gradient(125%_125%_at_50%_100%,#000_40%,#63e_100%)] '>
      <div className='logo font-bold text-white text-2xl'>
        <span className='logo font-bold '>Pass
          <span className='text-blue-800'>Apne</span>
          Pass</span>
      </div>
    <div className='credits my-2 flex'>
        Created by Garv Kapoor
        <a className='mx-5' href="https://www.linkedin.com/in/garv-kapoor-6a80b6414/?skipRedirect=true"><img src="/images/linkedin.png" className='w-11'/></a>
        <a href="https://github.com/origingiratina" className='text-current'><img src="/images/github.png" className='invert w-11'/></a>
    </div>
    </div>
  )
}
export default Footer
