import React, { useContext, useState } from 'react'
import SearchBar from './SearchBar'
import { AppContext } from '../../context/AppContext'

const Hero = () => {
  return (
    <div className='flex flex-col items-center justify-center w-full md:pt-36 pt-20 px-7 md:px-0 space-y-7 text-center '>
      <h1 className='md:text-4xl text-2xl relative font-bold text-slate-600 max-w-3xl mx-auto'>
        From Pages to Possibilities: <span className='text-black'>Build your own World</span>
      </h1>
      <p className='block text-slate-600 max-w-2xl mx-auto'>College Life is Expensive. Neuron Makes it Smarter.</p>
      <p className='block text-gray-500 max-w-2xl mx-auto'>Don't pay retail price for textbooks, dorm decor, or tech. Find high-quality, pre-loved campus essentials listed by students who walked the halls right before you</p>
      <SearchBar showFilter={false}/>
    </div>
  )
}

export default Hero