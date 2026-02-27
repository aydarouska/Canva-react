import React from 'react'
import { logo } from '../assets'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <div>
          <section id="header">
        <a href="#"> <img src={logo} alt="logo"/> </a>
        
        <div>
            <ul id="navBar">
             <li><Link classNameName="active" to="/">Home</Link></li>
             <li><Link to="/Shop">Shop</Link></li>
             <li><Link to="/Blog">Blog</Link></li>
             <li><Link to="/About">About</Link></li>
             <li><Link to="/Contact">Contact</Link></li>
             <li><Link id="lg_bag" to="/Cart"><i className="fa-sharp fa-solid fa-cart-shopping"></i></Link></li>
             <Link href="#" id="close"><i className="fa-solid fa-xmark"></i></Link>
            </ul>
            
        </div>
        <div id="mobil">
            <Link to="/cart"><i className="fa-sharp fa-solid fa-cart-shopping"></i></Link>
            <i id="bar" className="fas fa-outdent"></i>

        </div>
    </section>
    </div>
  )
}

export default NavBar