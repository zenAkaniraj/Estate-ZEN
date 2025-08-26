import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import About from './components/About'
import Projects from './components/Projects'
import Testimonials from './components/Testimonials'
function App() {
  return (<>
  
<div  className='w-full overflow-hidden'>
    <Header/>
    <About/>
    <Projects/>
    <Testimonials/>
</div>
    {/* <div className='min-h-screen mb-4 bg-cover bg-center flex items-center w-full overflow-hidden' style={{backgroundImage: "url('/header_img.png')"}} id='Header'></div> */}
  </>
  )
}

export default App
