import React, { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import NavBar from './Components/NavBar'
import Center from './Components/Center'
import Footer from './Components/Footer'
import About from './ComponetsAbout/About'
import Contact from './ComponetsAbout/Contact'
import Home from './pages/Home'
import 'remixicon/fonts/remixicon.css';

const App = () => {
  const [isDark,setIsDark] = useState(true);
  
  const AppLayout = ({ children }) => (
    <div style={{ backgroundColor: isDark ? '#0E1334' : '#eeeded', transition: 'all 0.4s ease' }}>
      <div className='min-h-screen flex flex-col justify-start' style={{ backgroundColor: isDark ? '#0E1334' : '#eeeded', transition: 'all 0.4s ease' }}>
        <NavBar isDark={isDark} setIsDark={setIsDark} />
        {children}
      </div>
    </div>
  );

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/app" element={
        <AppLayout>
          <Center isDark={isDark} />
          <Footer isDark={isDark} />
        </AppLayout>
      } />
      <Route path="/about" element={
        <AppLayout>
          <About isDark={isDark} />
        </AppLayout>
      } />
      <Route path="/contact" element={
        <AppLayout>
          <Contact isDark={isDark} />
        </AppLayout>
      } />
    </Routes>
  )
}

export default App
