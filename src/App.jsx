import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './assets/Navbar'
import Banner from './assets/Banner'
import Why from './assets/Why'
import Footer from './assets/Footer'
import Second from './assets/Second'


function App() {
  return (
    <Router>
       <Navbar />
      <Routes>
        <Route path="/" element={<Banner />} />
        <Route path="/second" element={<Second />} />
      </Routes>
      <Why />
       <Footer />
    </Router>
  )
}

export default App
