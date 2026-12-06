import React, { useState } from 'react'
import { assets } from '../assets/assets'
import { NavLink, useNavigate } from 'react-router-dom'

const navLinks = [
  { to: '/', label: 'HOME' },
  { to: '/doctors', label: 'ALL DOCTORS' },
  { to: '/about', label: 'ABOUT' },
  { to: '/contact', label: 'CONTACT' },
]

const Navbar = () => {

  const navigate = useNavigate()

  const [showMenu, setShowMenu] = useState(false)
  const [token, setToken] = useState(true)

  // Navigue, ferme le menu mobile et remonte en haut de la page
  const goTo = (path) => {
    navigate(path)
    setShowMenu(false)
    scrollTo(0, 0)
  }

  const logout = () => {
    setToken(false)
    setShowMenu(false)
  }

  return (
    <div className='flex items-center justify-between text-sm py-4 mb-5 border-b border-b-gray-400'>
      <img onClick={() => goTo('/')} className='w-44 cursor-pointer' src={assets.logo} alt="Prescripto" />

      {/* ------ Menu desktop ------ */}
      <ul className='hidden md:flex items-start gap-5 font-medium'>
        {navLinks.map(link => (
          <li key={link.to}>
            <NavLink to={link.to} onClick={() => scrollTo(0, 0)}>
              {({ isActive }) => (
                <>
                  <span className='block py-1'>{link.label}</span>
                  <hr className={`border-none outline-none h-0.5 bg-primary w-3/5 m-auto ${isActive ? 'block' : 'hidden'}`} />
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>

      <div className='flex items-center gap-4'>
        {token
          ? <div className='flex items-center gap-2 cursor-pointer group relative'>
              <img className='w-8 rounded-full' src={assets.profile_pic} alt="Profile" />
              <img className='w-2.5' src={assets.dropdown_icon} alt="" />
              <div className='absolute top-0 right-0 pt-14 text-base font-medium text-gray-600 z-20 hidden group-hover:block'>
                <div className='min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4'>
                  <p onClick={() => goTo('/my-profile')} className='hover:text-black cursor-pointer'>My Profile</p>
                  <p onClick={() => goTo('/my-appointments')} className='hover:text-black cursor-pointer'>My Appointments</p>
                  <p onClick={logout} className='hover:text-black cursor-pointer'>Logout</p>
                </div>
              </div>
            </div>
          : <button onClick={() => goTo('/login')} className='bg-primary text-white px-8 py-3 rounded-full font-light hidden md:block cursor-pointer'>
              Create account
            </button>
        }

        <img onClick={() => setShowMenu(true)} className='w-6 md:hidden cursor-pointer' src={assets.menu_icon} alt="Open menu" />

        {/* ------ Menu mobile ------ */}
        <div className={`${showMenu ? 'fixed inset-0 z-20 bg-white overflow-y-auto' : 'hidden'} md:hidden`}>
          <div className='flex items-center justify-between px-5 py-6'>
            <img className='w-36' src={assets.logo} alt="Prescripto" />
            <img className='w-7 cursor-pointer' onClick={() => setShowMenu(false)} src={assets.cross_icon} alt="Close menu" />
          </div>

          <ul className='mt-5 flex flex-col items-center gap-2 px-5 text-lg font-medium'>
            {navLinks.map(link => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  onClick={() => { setShowMenu(false); scrollTo(0, 0) }}
                  className={({ isActive }) => `inline-block rounded-full px-4 py-2 ${isActive ? 'bg-primary text-white' : ''}`}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className='mt-8 flex flex-col items-center gap-3 px-5 text-base text-gray-600'>
            {token ? (
              <>
                <p onClick={() => goTo('/my-profile')} className='cursor-pointer'>My Profile</p>
                <p onClick={() => goTo('/my-appointments')} className='cursor-pointer'>My Appointments</p>
                <p onClick={logout} className='cursor-pointer'>Logout</p>
              </>
            ) : (
              <button onClick={() => goTo('/login')} className='bg-primary text-white px-8 py-3 rounded-full font-light cursor-pointer'>
                Create account
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar
