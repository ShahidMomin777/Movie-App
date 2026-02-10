import React from 'react'
import { assets } from '../assets/assets'
import { ArrowRight, Calendar, CalendarIcon, ClockIcon } from 'lucide-react'
import{useNavigate} from 'react-router-dom'

const HeroSection = () => {

const navigate = useNavigate();


  return (
    <div className='flex flex-col items-start justify-center gap-4
    px-6 md:px-16 lg:px-36 bg-[url("/howls.jpg")] 
    bg-cover bg-center h-screen'>
      <img src= {assets.ghibliLogo} alt=""  className='max-h-270 lg:h-11 mt-20 w-60 h-90'/>
      <h1 className='text-5xl md:text-[70px] md:leading-18 font-semibold max-w-110 text-black'>Ghibli</h1>
      <div className='flex items-center gap-4 text-black-300'>
        <div className='text-gray-800'>Adventure|Animation|Magical </div>
        <div className='text-black'>
            <CalendarIcon className='w-4.6 h-4.6 text-black'/>2005
        </div>
        <div className='text-black'>
            <ClockIcon className='w-4.6 h-4.6 text-black'/>2h 40min
        </div>
      </div>
      <p className='max-w-md text-gray-900'>In Howl’s Moving Castle, the world feels like it’s stitched together by wind and whimsy. Cities lean toward the horizon, magic leaks into ordinary streets, and a walking castle groans like an old creature that refuses to rest. At its heart, the story quietly asks what it means to love without control and to grow without fear. Sophie’s journey isn’t about becoming extraordinary—it’s about realizing that kindness, patience, and courage were already enough. Meanwhile, Howl’s magic, flashy and powerful on the surface, hides a deep reluctance to face responsibility, 
        making the moving castle less a fortress and more a reflection of his wandering heart.</p>
        <button onClick={()=> navigate('/movies')} className='flex items-center gap-1 px-6 py-3 text-sm bg-primary hover:bg-primary-dull transition rounded-full font-medium cursor-pointer'>
            Explore Movies
            <ArrowRight className='w-5 h-5'/>
        </button>
    </div>
  )
}

export default HeroSection
