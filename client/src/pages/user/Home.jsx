import React from 'react'
import Hero from '../../components/user/Hero.jsx'
import NotesSection from '../../components/user/NotesSection.jsx'


const Home = () => {
  return (
    <div className='flex flex-col items-center space-y-7 text-center'>
      <Hero/>
      <NotesSection/>
    </div>
  )
}

export default Home