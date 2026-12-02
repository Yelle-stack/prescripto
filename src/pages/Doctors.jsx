import React, { useContext } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const specialities = [
  'General physician',
  'Gynecologist',
  'Dermatologist',
  'Pediatricians',
  'Neurologist',
  'Gastroenterologist',
]

const Doctors = () => {

  const { speciality } = useParams()
  const navigate = useNavigate()
  const { doctors } = useContext(AppContext)

  // Pas besoin de useState + useEffect : la liste filtrée se calcule directement
  const filterDoc = speciality
    ? doctors.filter(doc => doc.speciality.trim().toLowerCase() === speciality.trim().toLowerCase())
    : doctors

  return (
    <div>
      <p className='text-gray-600'>Browse through the doctors specialist.</p>

      <div className='flex flex-col sm:flex-row items-start gap-5 mt-5'>

        {/* ------ Filtres : pastilles défilantes sur mobile, liste verticale dès sm ------ */}
        <div className='flex sm:flex-col gap-2 sm:gap-3 w-full sm:w-auto overflow-x-auto sm:overflow-visible pb-2 sm:pb-0 text-sm text-gray-600'>
          {specialities.map(spec => (
            <button
              key={spec}
              onClick={() => speciality === spec ? navigate('/doctors') : navigate(`/doctors/${spec}`)}
              className={`flex-shrink-0 whitespace-nowrap text-left rounded-full sm:rounded-lg border px-4 py-2 sm:pr-16 transition-all duration-300 cursor-pointer ${
                speciality === spec
                  ? 'bg-primary border-primary text-white'
                  : 'border-gray-300 hover:border-primary hover:text-primary'
              }`}
            >
              {spec}
            </button>
          ))}
        </div>

        {/* ------ Liste des médecins ------ */}
        <div className='w-full'>
          <p className='text-sm text-gray-500 mb-4'>
            {filterDoc.length} {filterDoc.length === 1 ? 'doctor' : 'doctors'} found
            {speciality && <span> in <span className='text-gray-700 font-medium'>{speciality}</span></span>}
          </p>

          {filterDoc.length === 0 ? (
            <p className='rounded-xl border border-dashed border-gray-300 p-10 text-center text-gray-500'>
              No doctors available for this speciality.
            </p>
          ) : (
            <div className='grid grid-cols-auto gap-4 gap-y-6'>
              {filterDoc.map(item => (
                <div
                  onClick={() => { navigate(`/appointment/${item._id}`); scrollTo(0, 0) }}
                  className='group border border-blue-200 rounded-2xl overflow-hidden cursor-pointer bg-white transition-all duration-500 hover:-translate-y-2 hover:shadow-lg'
                  key={item._id}
                >
                  <img className='bg-blue-50 w-full transition-colors duration-500 group-hover:bg-primary' src={item.image} alt={item.name} />
                  <div className='p-4'>
                    <div className='flex items-center gap-2 text-sm text-green-500'>
                      <span className='w-2 h-2 bg-green-500 rounded-full'></span>
                      <p>Available</p>
                    </div>
                    <p className='text-gray-900 text-lg font-medium mt-1'>{item.name}</p>
                    <p className='text-gray-600 text-sm'>{item.speciality}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  )
}

export default Doctors
