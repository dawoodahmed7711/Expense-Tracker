import React from 'react'
import './home.css'
import { Router } from 'react-router-dom'
import  image from './img.webp'
import { NavLink } from 'react-router-dom'

function Home() {
  return (
    <>
    <section className="home">
      <p className="tag">Join the Beta Waitlist</p>

      <h1>
        Stop typing. <br />
        Start scanning.
      </h1>

      <p className="desc">
        The offline-first tracker that respects your privacy.
        Snap a receipt and let on-device AI handle the rest.
      </p>

      <div className="input-box">
     
        <NavLink className="link" to="/Expense">Expense Tracker</NavLink>
      </div>

      <p className="rating">⭐ ⭐ ⭐ ⭐ ⭐ | Join 1,200+ beta testers</p>

      <div className="phone">
        <div className='dynamic'></div>
        <div className="screen">
          <h3>Hello, Imran</h3>
          <p>Grocery Store -$84.20</p>
          <p>Coffee Shop -$5.00</p>
          <img className='img' src={image}></img>
        </div>
        <div className='menu'></div>
      </div>
    </section>
    

    <div className="cardlefttop">
        <p className="title">⚠️ High Spend Alert</p>
        <p>You spent $320 on dining this month</p>
      </div>
      

       <div className="cardleftbottom">
        <p className="title"> 💸 Subscription</p>
        <p>Netflix - $15 per Month</p>
      </div>

      <div className="cardrighttop">
        <p className="title">  📊 Weekly Insight</p>
        <p>You’re 15% under budget</p>
      </div>
  


        <div className="cardrightbottom">
        <p className="title">  🔐 Privacy Mode</p>
        <p>All data processed on-device in Privacy mode</p>
      </div>

    </>
  )
}

export default Home
