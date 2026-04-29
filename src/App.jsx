import React from 'react'
import { Route,Routes } from 'react-router-dom'
import MainLayout from '../components/Layout/MainLayout'
import HomePage from './Pages/Home/HomePage'
import AboutPage from './Pages/About/AboutPage'
import ProjectPage from './Pages/Project/ProjectPage'
import ProjectDetails from './Pages/Project/ProjectDetails'
import ContactPage from './Pages/Contact/ContactPage'

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<MainLayout />} >
        <Route index element={<HomePage/>}/>
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/projects" element={<ProjectPage />} />
        <Route path="/projects/:id" element={<ProjectDetails />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
    
    
    