import React from 'react'
import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <div className="hero">
      <h1>Welcome to My Blog</h1>
      <p>Read interesting articles on technology, programming, lifestyle and more.</p>
      <Link to="/blogs" className="btn btn-primary">Explore Blogs</Link>
    </div>
  )
}

export default Hero
