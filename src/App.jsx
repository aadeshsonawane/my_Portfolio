
import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import About from './sections/About'
import Contact from './sections/Contact'
import Experience from './sections/Experience'
import Footer from './sections/Footer'
import Home from './sections/Home'
import { Project } from './sections/Project'
import Skills from './sections/Skills'
import Testimonials from './sections/Testimonials'
// import CustomeCurser from './components/CustomeCurser'
import IntroAnimation from './components/IntroAnimation'
// import SpaceScrollIndicator from './components/SpaceScrollIndicator'

function App() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <>
      {showIntro && <IntroAnimation onFinish={() => setShowIntro(false)} />}
      <div className='gradient relative min-h-screen text-white'>
        {/* <CustomeCurser/> */}
        {/* <SpaceScrollIndicator/> */}
        <Navbar/>
        <Home/>
        <About/>
        <Skills/>
        <Project/>
        <Experience/>
        <Testimonials/>
        <Contact/>
        <Footer/>
      </div>
    </>
  )
}

export default App
