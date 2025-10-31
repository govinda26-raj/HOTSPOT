import React from 'react'

import "./App.css";
import AboutSection from './Components/AboutSection';
import Nav from './Components/Nav';
import HomePage from './Components/Homepage';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
const App = () => {
  return (
    <div className='App'>
     
      <div>
        <BrowserRouter>
            <Nav/>
            <Routes>
              <Route path='/' element={<HomePage/>}/>
              <Route path='/about' element={<AboutSection/>}/>
            </Routes>
           <footer/>
          </BrowserRouter>
             </div>
    </div>
  )
}

export default App
