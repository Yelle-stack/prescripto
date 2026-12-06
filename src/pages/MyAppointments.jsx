import React, { useContext, useState } from 'react'
import { AppContext } from '../context/AppContext'

const MyAppointments = () => {

  const { doctors } = useContext(AppContext)

  const [paidIds, setPaidIds] = useState([])
  const [cancelledIds, setCancelledIds] = useState([])

  // Pour l'instant : 3 médecins avec une date écrite en dur.
  // Plus tard, cette liste viendra du backend.
  const appointments = doctors.slice(0, 3)

  const payOnline = (id) => {
    // TODO : ouvrir le paiement en ligne ici
    setPaidIds(prev => [...prev, id])
  }

  const cancelAppointment = (id) => {
    if (window.confirm('Do you really want to cancel this appointment?')) {
      setCancelledIds(prev => [...prev, id])
    }
  }

  const getStatus = (id) => {
    if (cancelledIds.includes(id)) return { label: 'Cancelled', style: 'bg-red-50 text-red-600' }
    if (paidIds.includes(id)) return { label: 'Paid', style: 'bg-green-50 text-green-600' }
    return { label: 'Payment pending', style: 'bg-amber-50 text-amber-600' }
  }

  return (
    <div>
      <p className='pb-3 mt-12 text-lg font-medium text-zinc-700 border-b'>My appointments</p>

      {appointments.length === 0 ? (
        <p className='mt-8 rounded-xl border border-dashed border-gray-300 p-10 text-center text-gray-500'>
          You have no appointments yet.
        </p>
      ) : (
        <div className='mt-6 flex flex-col gap-4'>
          {appointments.map(item => {
            const status = getStatus(item._id)
            const isCancelled = cancelledIds.includes(item._id)
            const isPaid = paidIds.includes(item._id)

            return (
              <div
                key={item._id}
                className={`flex flex-col sm:flex-row gap-4 sm:gap-6 rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-opacity ${isCancelled ? 'opacity-60' : ''}`}
              >
                <img className='w-full sm:w-32 rounded-lg bg-indigo-50 object-cover' src={item.image} alt={item.name} />

                <div className='flex-1 text-sm text-zinc-600'>
                  <div className='flex flex-wrap items-center gap-2'>
                    <p className='text-neutral-800 text-base font-semibold'>{item.name}</p>
                    <span className={`rounded-full px-3 py-0.5 text-xs font-medium ${status.style}`}>{status.label}</span>
                  </div>
                  <p>{item.speciality}</p>

                  <p className='mt-2 font-medium text-zinc-700'>Address:</p>
                  <p>{item.address.line1}</p>
                  <p>{item.address.line2}</p>

                  <p className='mt-2'>
                    <span className='font-medium text-neutral-700'>Date & Time:</span> 25 July 2027 | 8:30 PM
                  </p>
                </div>

                {!isCancelled && (
                  <div className='flex flex-col gap-2 justify-end sm:min-w-48'>
                    {!isPaid && (
                      <button
                        onClick={() => payOnline(item._id)}
                        className='rounded-full border border-primary py-2 text-sm text-primary cursor-pointer hover:bg-primary hover:text-white transition-all duration-300'
                      >
                        Pay online
                      </button>
                    )}
                    <button
                      onClick={() => cancelAppointment(item._id)}
                      className='rounded-full border border-gray-300 py-2 text-sm text-stone-500 cursor-pointer hover:border-red-600 hover:bg-red-600 hover:text-white transition-all duration-300'
                    >
                      Cancel appointment
                    </button>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default MyAppointments
