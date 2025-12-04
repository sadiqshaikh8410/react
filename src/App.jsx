import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import React from 'react'
import Card from './Components/Card'
import Navbar from './Components/Navbar'
import { BrowserRouter, Routes,Route } from 'react-router-dom'
import Aboutus from "../src/Components/Aboutus"
import Contactus from "../src/Components/Contactus"
function App() {
  return (
    <>
      {/* <Navbar />
      <div className="product-container">
        <Card />
     

      </div> */}
      <BrowserRouter>
      <Navbar/>
      <Routes>
<Route path='/' element={<Card/>}/>
<Route path='/about' element={<Aboutus/>}/>
<Route path='/contact' element={<Contactus/>}/>
      </Routes>
      {/* <Footer/> */}
      </BrowserRouter>
    </>
  )
}

export default App
