import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import AppRoutes from './routes/AppRoutes'

// Main App component
// keeps navbar and footer common on every page
function App() {
  return (
    <div className="app-wrapper">
      <Navbar />
      <div className="main-content">
        <AppRoutes />
      </div>
      <Footer />
    </div>
  )
}

export default App
