import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const Banner = () => {

  const navigate = useNavigate()

  return (
    <div className='relative flex overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#5f6FFF,#3f4bd6)] px-6 sm:px-10 md:px-14 lg:px-12 my-20 md:mx-10'>

      {/* ---------- Décor ---------- */}
      <div className='pointer-events-none absolute -top-20 -left-20 h-64 w-64 rounded-full bg-white/10'></div>
      <div className='pointer-events-none absolute -bottom-28 left-1/3 h-72 w-72 rounded-full bg-white/10'></div>

      {/* -------- Left Side -------- */}
      <div className='relative z-10 flex-1 py-8 sm:py-10 md:py-16 lg:py-24 lg:pl-5'>
        <span className='inline-block rounded-full bg-white/15 px-4 py-1 text-xs sm:text-sm text-white mb-4'>
          Join Prescripto today
        </span>

        <div className='text-xl sm:text-2xl md:text-3xl lg:text-5xl font-semibold text-white'>
          <p>Book Appointment</p>
          <p className='mt-4'>With 100+ Trusted Doctors</p>
        </div>

        <button
          onClick={() => { navigate('/login'); scrollTo(0, 0) }}
          className='mt-6 flex items-center gap-2 bg-white text-sm sm:text-base text-gray-700 px-8 py-3 rounded-full shadow-lg cursor-pointer hover:scale-105 transition-all duration-300'
        >
          Create account <img className='w-3' src={assets.arrow_icon} alt="" />
        </button>
      </div>

      {/* -------- Right Side -------- */}
      <div className='hidden md:block md:w-1/2 lg:w-[370px] relative z-10'>
        <img className='w-full absolute bottom-0 right-0 max-w-md' src={assets.appointment_img} alt="" />
      </div>
    </div>
  )
}

export default Banner
