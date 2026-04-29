import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../Header/Navbar'
import Footer from '../Footer/Footer'

const MainLayout = () => {
  return (
    <>
    <Navbar/>
    <main>
        <Outlet/>
    </main>
    <Footer/>
    
    </>
  )
}

export default MainLayout