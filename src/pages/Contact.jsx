import React, { useState } from 'react'
import { assets } from '../assets/assets'

const iconProps = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

const PinIcon = () => (
  <svg {...iconProps}><path d='M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11z' /><circle cx='12' cy='10' r='2.5' /></svg>
)
const PhoneIcon = () => (
  <svg {...iconProps}><path d='M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z' /></svg>
)
const MailIcon = () => (
  <svg {...iconProps}><rect x='3' y='5' width='18' height='14' rx='2' /><path d='m3 7 9 6 9-6' /></svg>
)

const InfoItem = ({ icon, label, children }) => (
  <div className='flex items-start gap-4'>
    <div className='flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary'>
      {icon}
    </div>
    <div>
      <p className='font-medium text-gray-700'>{label}</p>
      <div className='text-gray-500'>{children}</div>
    </div>
  </div>
)

const Contact = () => {

  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO : envoyer le message à ton backend ici
    console.log(form)
    setSent(true)
    setForm({ name: '', email: '', message: '' })
  }

  const inputClass = 'w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition-colors focus:border-primary'

  return (
    <div>

      <div className='text-center text-2xl pt-10 text-gray-500'>
        <p>CONTACT <span className='text-gray-700 font-semibold'>US</span></p>
        <div className='w-12 h-0.5 bg-primary mx-auto mt-3'></div>
      </div>

      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 text-sm'>

        <img className='w-full md:max-w-[360px] rounded-lg' src={assets.contact_image} alt="" />

        <div className='flex flex-col justify-center gap-6'>
          <p className='font-semibold text-lg text-gray-600'>OUR OFFICE</p>

          <InfoItem icon={<PinIcon />} label='Address'>
            <p>54709 Willms Station<br />Suite 350, Washington, USA</p>
          </InfoItem>

          <InfoItem icon={<PhoneIcon />} label='Phone'>
            <a href='tel:+14155550132' className='hover:text-primary transition-colors'>(415) 555-0132</a>
          </InfoItem>

          <InfoItem icon={<MailIcon />} label='Email'>
            <a href='mailto:prescripto@gmail.com' className='hover:text-primary transition-colors'>prescripto@gmail.com</a>
          </InfoItem>

          <div className='mt-2 rounded-2xl border border-gray-200 p-6 max-w-sm'>
            <p className='font-semibold text-lg text-gray-600'>CAREERS AT PRESCRIPTO</p>
            <p className='text-gray-500 mt-2'>Learn more about our teams and job openings.</p>
            <button className='mt-4 rounded-full border border-primary px-8 py-3 text-sm text-primary cursor-pointer hover:bg-primary hover:text-white transition-all duration-300'>
              Explore Jobs
            </button>
          </div>
        </div>

      </div>

      {/* ------ Contact form ------ */}
      <div className='mx-auto mb-28 max-w-xl rounded-2xl border border-gray-200 p-6 sm:p-10'>
        <p className='text-xl font-medium text-gray-700'>Send us a message</p>
        <p className='mt-1 text-sm text-gray-500'>We usually reply within one business day.</p>

        {sent ? (
          <p className='mt-6 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700'>
            Thank you! Your message has been sent.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className='mt-6 flex flex-col gap-4'>
            <input className={inputClass} type='text' name='name' value={form.name} onChange={handleChange} placeholder='Your name' required />
            <input className={inputClass} type='email' name='email' value={form.email} onChange={handleChange} placeholder='Your email' required />
            <textarea className={inputClass} name='message' value={form.message} onChange={handleChange} placeholder='Your message' rows={5} required />
            <button type='submit' className='self-start rounded-full bg-primary px-10 py-3 text-sm text-white cursor-pointer hover:opacity-90 transition-opacity'>
              Send message
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

export default Contact
