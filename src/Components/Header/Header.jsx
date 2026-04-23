import React from 'react'
import './header.css'
import { Router } from 'react-router-dom'
function Header() {
  
  return (
   <header className="header">
      <div className="logo">Pathio</div>

      <nav className="nav">
        <a href="#">Home</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
        <a href="#">Pricing</a>
      </nav>

      <div className="auth">
        <a href="#" className="login">Login</a>
        <button className="btn">Join Waitlist</button>
      </div>
    </header>

  )
}

export default Header
