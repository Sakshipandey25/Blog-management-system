import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaBars } from 'react-icons/fa'

// simple navbar, mobile menu toggled with a boolean state
const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false)

  const toggleMenu = () => {
    setShowMenu(!showMenu)
  }

  return (
    <nav className="navbar">
      <div className="logo">My Blog Admin</div>

      <div className="menu-icon" onClick={toggleMenu}>
        <FaBars />
      </div>

      <ul className={showMenu ? 'show' : ''}>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/blogs">Blogs</Link></li>
        <li><Link to="/categories">Categories</Link></li>
        <li><Link to="/add-blog">Add Blog</Link></li>
      </ul>
    </nav>
  )
}

export default Navbar
