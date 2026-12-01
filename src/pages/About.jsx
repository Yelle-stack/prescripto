import React from 'react'
import { assets } from '../assets/assets'

const reasons = [
  {
    number: '01',
    title: 'EFFICIENCY',
    text: 'Streamlined appointment scheduling that fits into your busy lifestyle.',
  },
  {
    number: '02',
    title: 'CONVENIENCE',
    text: 'Access to a network of trusted healthcare professionals in your area.',
  },
  {
    number: '03',
    title: 'PERSONALIZATION',
    text: 'Tailored recommendations and reminders to help you stay on top of your health.',
  },
]

const About = () => {
  return (
    <div>

      <div className='text-center text-2xl pt-10 text-gray-500'>
        <p>ABOUT <span className='text-gray-700 font-medium'>US</span></p>
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-12'>
        <img className='w-full md:max-w-[360px]' src={assets.about_image} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600'>
          <p>Welcome to Prescripto, your trusted partner in managing your healthcare needs conveniently and efficiently. At Prescripto, we understand the challenges individuals face when it comes to scheduling doctor appointments and managing their health records.</p>
          <p>Prescripto is committed to excellence in healthcare technology. We continuously strive to enhance our platform, integrating the latest advancements to improve user experience and deliver superior service. Whether you're booking your first appointment or managing ongoing care, Prescripto is here to support you every step of the way.</p>
          <b className='text-gray-800'>Our Vision</b>
          <p>Prescripto is to create a seamless healthcare experience for every user. We aim to bridge the gap between patients and healthcare providers, making it easier for you to access the care you need, when you need it.</p>
        </div>
      </div>

      {/* ------ Why choose us ------ */}
      <div className='text-center mt-16 mb-10'>
        <p className='text-2xl text-gray-500'>WHY <span className='text-gray-700 font-semibold'>CHOOSE US</span></p>
        <div className='w-12 h-0.5 bg-primary mx-auto mt-3'></div>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-20'>
        {reasons.map((item) => (
          <div
            key={item.number}
            className='group flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-8 sm:p-10 cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:bg-primary hover:border-primary'
          >
            <span className='text-4xl font-semibold text-primary/30 transition-colors duration-300 group-hover:text-white/40'>
              {item.number}
            </span>
            <b className='text-base tracking-wide text-gray-800 transition-colors duration-300 group-hover:text-white'>
              {item.title}
            </b>
            <p className='text-[15px] leading-relaxed text-gray-600 transition-colors duration-300 group-hover:text-white/90'>
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default About
