import React from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'

const Header = () => {
  return (
    <div className='relative flex flex-col md:flex-row flex-wrap overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#5f6FFF,#3f4bd6)] px-6 md:px-10 lg:px-20'>

      {/* ---------- Décor ---------- */}
      <div className='pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-white/10'></div>
      <div className='pointer-events-none absolute -bottom-32 right-1/3 h-80 w-80 rounded-full bg-white/10'></div>

      {/* ---------- Left Side ---------- */}
      <div className='relative z-10 md:w-1/2 flex flex-col items-start justify-center gap-5 py-10 m-auto md:py-[10vw]'>
        <span className='rounded-full bg-white/15 px-4 py-1 text-xs sm:text-sm text-white'>
          Healthcare made simple
        </span>

        <h1 className='text-3xl md:text-4xl lg:text-5xl text-white font-semibold leading-tight md:leading-tight lg:leading-tight'>
          Book Appointment <br /> With Trusted Doctors
        </h1>

        <div className='flex flex-col md:flex-row items-center gap-3 text-white/90 text-sm font-light'>
          <img className='w-28' src={assets.group_profiles} alt="Patients" />
          <p>
            Simply browse through our extensive list of trusted doctors, <br className='hidden sm:block' />
            schedule your appointment hassle-free.
          </p>
        </div>

        <div className='flex flex-wrap items-center gap-3 m-auto md:m-0'>
          <a
            href='#speciality'
            className='flex items-center gap-2 bg-white px-8 py-3 rounded-full text-gray-700 text-sm shadow-lg hover:scale-105 transition-all duration-300'
          >
            Book appointment <img className='w-3' src={assets.arrow_icon} alt="" />
          </a>
          <Link
            to='/doctors'
            onClick={() => scrollTo(0, 0)}
            className='rounded-full border border-white/60 px-8 py-3 text-sm text-white hover:bg-white/10 transition-all duration-300'
          >
            Browse doctors
          </Link>
        </div>
      </div>

      {/* ---------- Right Side ----------- */}
      <div className='relative z-10 md:w-1/2'>
        <img className='w-full md:absolute md:bottom-0 h-auto' src={assets.header_img} alt="" />
      </div>
    </div>
  )
}

export default Header
