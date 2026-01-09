import { React, useEffect } from 'react'
import './App.css'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Education from './components/Education'

function App() {
  useEffect(()=>{
    AOS.init({
      duration:1000,
    })
  },[])


  return (
    <main className='bg-gray-950'>
      <Hero />
      <Navbar />
      <About />
      <Skills />
      <Education />
      <Projects />
      <Contact />

    </main>
  )
}

export default App
