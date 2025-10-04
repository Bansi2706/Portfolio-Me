import React from 'react'
import Header from './Components/Header'
import Education from './Components/Education'
import Skills from './Components/Skill'
import Projects from './Components/Projects'
import Contact from './Components/Contact'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Header/>} />
          <Route path='/Education' element={<Education/>} />
          <Route path='/Skills' element={<Skills/>} />
          <Route path='/Projects' element={<Projects/>} />
          <Route path='/Contact' element={<Contact/>} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App

{/* <Header/>
      <Home/>
      <Education/>
      <Skills/>
      <Projects/>
      <Contact/> */}