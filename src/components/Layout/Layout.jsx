import React from 'react'
import { Outlet } from 'react-router-dom';
import Footer from './../Footer/Footer';
import MyNavbar from './../Navbar/Navbar';

export default function Layout() {
  return (
    <>


      <MyNavbar />

    <div className='w-[80%] container mx-auto p-4 pt-20 min-h-screen'>
      <Outlet/>
     </div>

     <Footer />

    </>
  )
}
