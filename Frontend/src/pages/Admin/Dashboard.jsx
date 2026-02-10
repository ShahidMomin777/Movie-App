import React, { useState, useEffect } from 'react'
import Title from '../../components/admin/Title'
import { dummyDashboardData } from '../../assets/assets'

const Dashboard = () => {
const [dashboardData, setDashboardData] = useState({

  activeShows:[]
})

 useEffect(() => {
    setDashboardData(dummyDashboardData)
  }, [])

  return (
    <>
      <Title text1="Admin" text2="Dashboard"/>
      <div className='relative flex flex-wrap gap-6 mt-4 max-w-5xl'>
        {
        dashboardData.activeShows.map((show)=>(
          <div key={show._id} className='w-55 rounded-lg overflow-hidden
          h-full pb-3 bg-primary/10 border border-primary/20
          hover:-translate-y-1 transition duration-300'>
          <img src={show.movie.poster_path} className='h-50 w-full object-cover' alt="" />
          <p className='font-medium p-2 truncate'>{show.movie.title} </p>
          </div>
        ))
      
      }
      </div>
    </>
  )
}

export default Dashboard
