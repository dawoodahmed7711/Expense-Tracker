import React from 'react'
import './footer.css'
import { Router } from 'react-router-dom'
function Footer() {
  return (
     <footer className="footer">
      <div className='line'></div>
      <h2>Pathio</h2>
      <p>Your smart expense tracking partner.</p>

      <div className="links">
        <a href="#">Features</a>
        <a href="#">Pricing</a>
        <a href="#">Privacy</a>
        <a href="#">Contact</a>
      </div>
      
      <p className="copy">© 2026 Pathio. All rights reserved.</p>
    </footer>
  )
}

export default Footer
