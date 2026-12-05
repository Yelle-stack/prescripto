import React, { useState } from 'react'
import { assets } from '../assets/assets'

const inputClass = 'w-full rounded border border-gray-300 bg-white px-3 py-1.5 outline-none focus:border-primary'

const Field = ({ label, children }) => (
  <>
    <p className='font-medium text-neutral-700'>{label}</p>
    <div>{children}</div>
  </>
)

const MyProfile = () => {

  const [userData, setUserData] = useState({
    name: 'Edward Vincent',
    image: assets.profile_pic,
    email: 'richardjameswap@gmail.com',
    phone: '+1 123 456 7890',
    address: {
      line1: '57th Cross, Richmond',
      line2: 'Circle, Church Road, London'
    },
    gender: 'Male',
    dob: '2000-01-20'
  })

  const [isEdit, setIsEdit] = useState(false)
  const [backup, setBackup] = useState(null)

  const startEdit = () => {
    setBackup(userData)
    setIsEdit(true)
  }

  const cancelEdit = () => {
    setUserData(backup)
    setIsEdit(false)
  }

  const saveEdit = () => {
    // TODO : envoyer userData au backend ici
    setIsEdit(false)
  }

  const formattedDob = new Date(userData.dob).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC'
  })

  return (
    <div className='max-w-lg rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm text-sm'>

      {/* ------ En-tête : photo et nom ------ */}
      <div className='flex flex-col sm:flex-row sm:items-center gap-5'>
        <img className='h-24 w-24 rounded-full object-cover ring-4 ring-primary/20' src={userData.image} alt={userData.name} />

        {isEdit
          ? <input
              className={`${inputClass} text-2xl font-medium`}
              type='text'
              value={userData.name}
              onChange={e => setUserData(prev => ({ ...prev, name: e.target.value }))}
            />
          : <p className='text-3xl font-medium text-neutral-800'>{userData.name}</p>
        }
      </div>

      <hr className='my-6 border-gray-200' />

      {/* ------ Contact ------ */}
      <p className='text-xs font-semibold tracking-wide text-neutral-500'>CONTACT INFORMATION</p>
      <div className='mt-3 grid grid-cols-[1fr_2fr] sm:grid-cols-[1fr_3fr] items-center gap-y-3 text-neutral-700'>

        <Field label='Email'>
          <a href={`mailto:${userData.email}`} className='text-primary break-all'>{userData.email}</a>
        </Field>

        <Field label='Phone'>
          {isEdit
            ? <input className={inputClass} type='tel' value={userData.phone} onChange={e => setUserData(prev => ({ ...prev, phone: e.target.value }))} />
            : <a href={`tel:${userData.phone.replace(/\s/g, '')}`} className='text-primary'>{userData.phone}</a>
          }
        </Field>

        <Field label='Address'>
          {isEdit
            ? <div className='flex flex-col gap-2'>
                <input className={inputClass} type='text' value={userData.address.line1} onChange={e => setUserData(prev => ({ ...prev, address: { ...prev.address, line1: e.target.value } }))} />
                <input className={inputClass} type='text' value={userData.address.line2} onChange={e => setUserData(prev => ({ ...prev, address: { ...prev.address, line2: e.target.value } }))} />
              </div>
            : <p className='text-gray-600'>{userData.address.line1}<br />{userData.address.line2}</p>
          }
        </Field>
      </div>

      {/* ------ Informations de base ------ */}
      <p className='mt-8 text-xs font-semibold tracking-wide text-neutral-500'>BASIC INFORMATION</p>
      <div className='mt-3 grid grid-cols-[1fr_2fr] sm:grid-cols-[1fr_3fr] items-center gap-y-3 text-neutral-700'>

        <Field label='Gender'>
          {isEdit
            ? <select className={`${inputClass} max-w-32`} value={userData.gender} onChange={e => setUserData(prev => ({ ...prev, gender: e.target.value }))}>
                <option value='Male'>Male</option>
                <option value='Female'>Female</option>
              </select>
            : <p className='text-gray-600'>{userData.gender}</p>
          }
        </Field>

        <Field label='Birthday'>
          {isEdit
            ? <input className={`${inputClass} max-w-44`} type='date' value={userData.dob} onChange={e => setUserData(prev => ({ ...prev, dob: e.target.value }))} />
            : <p className='text-gray-600'>{formattedDob}</p>
          }
        </Field>
      </div>

      {/* ------ Boutons ------ */}
      <div className='mt-10 flex gap-3'>
        {isEdit ? (
          <>
            <button className='rounded-full bg-primary px-8 py-2 text-white cursor-pointer hover:opacity-90 transition-opacity' onClick={saveEdit}>
              Save information
            </button>
            <button className='rounded-full border border-gray-300 px-8 py-2 text-gray-600 cursor-pointer hover:bg-gray-50 transition-colors' onClick={cancelEdit}>
              Cancel
            </button>
          </>
        ) : (
          <button className='rounded-full border border-primary px-8 py-2 cursor-pointer hover:bg-primary hover:text-white transition-all' onClick={startEdit}>
            Edit
          </button>
        )}
      </div>
    </div>
  )
}

export default MyProfile
