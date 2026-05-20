import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbaar from '../components/Navbaar'
import { useSelector } from 'react-redux'
import { LoaderCircle } from 'lucide-react'
import Login from './Login'

const Layout = () => {

  const { user, loading } = useSelector(state => state.auth)

  if (loading) {
    return (
      <div className='min-h-screen flex items-center justify-center bg-gray-50'>
        <LoaderCircle className='animate-spin text-blue-500' size={48} />
      </div>
    )
  }

  return (
    <div>
      {
        user ? (
          <div className='min-h-screen bg-gray-50'>
            <Navbaar />
            <Outlet />
          </div>
        )
        : <Login />
      }
    </div>
  )
}

export default Layout
