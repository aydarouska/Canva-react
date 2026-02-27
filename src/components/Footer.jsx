import React from 'react'
import { app, logo, pay, play } from '../assets'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <div>

      <section id="newsLetter" className="section-p1 section-m1">
        <div className="newText">
            <h4>Sign Up For NewsLetters</h4>
            <p>Get E-mail Updates About Our Latest Shop And <span>Special Offers</span></p>
        </div>
        <div className="form">
            <input type="text" placeholder="Your Emaill Adress"/>
            <button className="normal">Sign Up</button>
        </div>

    </section>

       <footer className="section-p1 ">
        <div className="col">
            <img className="logo" src={logo} alt=""/>
            <h4>Contacts</h4>
            <p><strong>Adress: </strong> 563 Welligntone Roas , Street,San Fransisco</p>
            <p><strong>Phone: </strong> +002 010 64 50 16 82 </p>
            <p><strong>Hours: </strong> 10:00 - 18:00 , Mon - Sat</p>

            <div className="folow">
                <h4>Follw Us </h4>
                <div className="icon">
                    <i className="fa-brands fa-facebook"></i>
                    <i className="fa-brands fa-twitter"></i>
                    <i className="fa-brands fa-instagram"></i>
                    <i className="fa-brands fa-youtube"></i>
                    <i className="fa-brands fa-pinterest"></i>
                </div>
            </div>
        </div>

        <div className="col">
            <h4>About</h4>
            <Link to="/about">About Us</Link>
            <Link to="/delivery">Delivery Information</Link>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms & Condition</Link>
            <Link to="/contact">Contact Us</Link>
         </div>


         <div className="col">
            <h4>My Account</h4>
            <Link to="/signin">Sign In</Link>
            <Link to="/cart">View Cart</Link>
            <Link to="/wishlist">My Wishlist</Link>
            <Link to="/track">Track My Order</Link>
            <Link to="/help">Help</Link>
         </div>

         <div className="col install">
            <h4>Install App</h4>
            <p>From App Store Or Google Play</p>
            <div className="row" style={{display:"flex", gap:"10px"}}>
                <img src={app} alt=""/>
                <img src={play} alt=""/>
            </div>
            <p>Secured Payment Gateways</p>
            <img src={pay} alt=""/>

         </div>

         <div className="copyRight">
            <p>@ 2022, Tech2 etc - HTML CSS ECOMMERCE TEMPLETS</p>
         </div>


    </footer> 
    </div>
  )
}

export default Footer