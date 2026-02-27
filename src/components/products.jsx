
import React from 'react'

import { Link } from 'react-router-dom'
import { productn1, productn2,productn3,productn4,productn5,productn6,productn7,productn8,} from '../assets'
import { bannerb1, bannerb2, bannerb4, bannerb7, bannerb10, bannerb14, bannerb16, bannerb17, bannerb18, bannerb19, bannerb20 } from '../assets'


const products = () => {
  return (
    <div>
      
    <section id="bannar" className="section-m1">
     <h4>Repair Services</h4>
     <h2>Up To <span> 70% Off</span> - All T-Shirts & Accessories</h2>
     <button className="normal">Explore More</button>
    </section>


    <section id="Product1" className="section-p1">
        <h2>New Arrivals</h2>
        <p>Summer Collection New Modern Design</p>

        <div className="pro_container">
          
            <div className="pro">
                <img src={productn1} alt=""/>
                <div className="descreption">
                    <span>adidas</span>
                    <h5>Carton Astrount T-Shirts</h5>
                    <div className="star">
                        <i className="fa fa-star "></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                    </div>
                    <h4>$90</h4>
                </div>
                <Link to="/cart"><i className="fa-solid fa-cart-plus cart"></i></Link>
            </div>

            <div className="pro">
                <img src={productn2} alt=""/>
                <div className="descreption">
                    <span>adidas</span>
                    <h5>Carton Astrount T-Shirts</h5>
                    <div className="star">
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                    </div>
                    <h4>$90</h4>
                </div>
                <Link to="/cart"><i className="fa-solid fa-cart-plus cart"></i></Link>
            </div>


            <div className="pro">
                <img src={productn3} alt=""/>
                <div className="descreption">
                    <span>adidas</span>
                    <h5>Carton Astrount T-Shirts</h5>
                    <div className="star">
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                    </div>
                    <h4>$90</h4>
                </div>
                <Link to="/cart"><i className="fa-solid fa-cart-plus cart"></i></Link>
            </div>


            <div className="pro">
                <img src={productn4} alt=""/>
                <div className="descreption">
                    <span>adidas</span>
                    <h5>Carton Astrount T-Shirts</h5>
                    <div className="star">
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                    </div>
                    <h4>$90</h4>
                </div>
                <Link to="/cart"><i className="fa-solid fa-cart-plus cart"></i></Link>
            </div>


            <div className="pro">
                <img src={productn5} alt=""/>
                <div className="descreption">
                    <span>adidas</span>
                    <h5>Carton Astrount T-Shirts</h5>
                    <div className="star">
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                    </div>
                    <h4>$90</h4>
                </div>
                <Link to="/cart"><i className="fa-solid fa-cart-plus cart"></i></Link>
            </div>


            <div className="pro">
                <img src={productn6} alt=""/>
                <div className="descreption">
                    <span>adidas</span>
                    <h5>Carton Astrount T-Shirts</h5>
                    <div className="star">
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                    </div>
                    <h4>$90</h4>
                </div>
                <Link to="/cart"><i className="fa-solid fa-cart-plus cart"></i></Link>
            </div>


            <div className="pro">
                <img src={productn7} alt=""/>
                <div className="descreption">
                    <span>adidas</span>
                    <h5>Carton Astrount T-Shirts</h5>
                    <div className="star">
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                    </div>
                    <h4>$90</h4>
                </div>
                <Link to="/cart"><i className="fa-solid fa-cart-plus cart"></i></Link>
            </div>


            <div className="pro">
                <img src={productn8} alt=""/>
                <div className="descreption">
                    <span>adidas</span>
                    <h5>Carton Astrount T-Shirts</h5>
                    <div className="star">
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                    </div>
                    <h4>$90</h4>
                </div>
                <Link to="/cart"><i className="fa-solid fa-cart-plus cart"></i></Link>
            </div>


        </div>
    </section>


    <section id="sm_bannar" className="section-p1">
     <div className="bannar_box">
        <h4>Crazy Deals</h4>
        <h2>Buy 1 Get 1 Free</h2>
        <span>The Best classNameic Drees Is ONe Sale At Care</span>
        <button className="white">Learn More</button>
     </div>

     <div className="bannar_box bannar_box2">
        <h4>Spring/Summer</h4>
        <h2>Upcoming Season</h2>
        <span>The Best classNameic Drees Is ONe Sale At Care</span>
        <button className="white">Collection</button>
     </div>
    </section>


    <section id="bannar3">
        <div className="bannar_box">
            <h2>SEASONAL SALE</h2>
            <h3>Winter Collection -50% OFF</h3>
         </div>
         
         <div className="bannar_box bannnarr_1">
            <h2>NEW FOOTWEAR COLLECTION </h2>
            <h3>Spring / Summer 2022</h3>
         </div>

         <div className="bannar_box bannnarr_2">
            <h2>T-SHIRTS</h2>
            <h3> New Trendly Prints</h3>
         </div>

    </section>


    </div>
  )
}

export default products