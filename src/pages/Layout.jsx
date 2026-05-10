import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbaar from '../components/Navbaar'

const Layout = () => {
  return (
    <div>
       
      <div className='min-h-screen bg-gray-50'>
              <Navbaar/>
              <Outlet/>
              
      </div>
      
    </div>
  )
}

export default Layout
