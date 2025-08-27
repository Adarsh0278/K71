import React from 'react'
import { Route,Routes } from 'react-router-dom'
import Home from './pages/home'
import Projects from './pages/projects'
import Agency from './pages/agency'

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<Agency />} />
        <Route path="/projects" element={<Projects />} />
      </Routes>
      
      
    </div>
  )
}

export default App