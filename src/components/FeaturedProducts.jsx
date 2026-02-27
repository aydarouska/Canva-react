import React from 'react'
import { Link } from 'react-router-dom'
import { productf1, productf2, productf3,productf4, productf5,productf6, productf7,productf8 } from '../assets'

const FeaturedProducts = () => {
  return (
    <div>
      
    <section id="Product1" className="section-p1">
        <h2>Featured Products</h2>
        <p>Summer Collection New Modern Design</p>

        <div className="pro_container">
            <div className="pro">

            <img  src={productf1} alt=""/>

            <div className="descreption">

            <span>adidas</span>
            <h5>Carton Astrount T-Shirts</h5>

            <div className="star">
            <Link to={"/"} className="hvr-icon-pop">
            <i className="fa fa-star hvr-icon"></i>
            </Link>      
            <Link to={"/"} className="hvr-icon-pop">
            <i className="fa fa-star hvr-icon"></i>
            </Link>    
            <Link to={"/"} className="hvr-icon-pop">
            <i className="fa fa-star hvr-icon"></i>
            </Link>      
            <Link to={"/"} className="hvr-icon-pop">
            <i className="fa fa-star hvr-icon"></i>
            </Link>      
            <Link to={"/"} className="hvr-icon-pop">
            <i className="fa fa-star hvr-icon"></i>
            </Link>

            </div>
            <h4>$90</h4>
            </div>
             
            <i className="fa-solid fa-cart-plus cart hvr-icon"></i>
				 
            </div>

            <div className="pro">
                <img src={productf2} alt=""/>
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
                <Link to="/"><i className="fa-solid fa-cart-plus cart"></i></Link>
            </div>


            <div className="pro">
                <img src={productf3} alt=""/>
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
                <Link to="/"><i className="fa-solid fa-cart-plus cart"></i></Link>
            </div>


            <div className="pro">
                <img src={productf4} alt=""/>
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
                <Link to="/"><i className="fa-solid fa-cart-plus cart"></i></Link>
            </div>


            <div className="pro">
                <img src={productf5} alt=""/>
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
                <Link to="/"><i className="fa-solid fa-cart-plus cart"></i></Link>
            </div>


            <div className="pro">
                <img src={productf6} alt=""/>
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
                <Link to="/"><i className="fa-solid fa-cart-plus cart"></i></Link>
            </div>


            <div className="pro">
                <img src={productf7} alt=""/>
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
                <Link to="/"><i className="fa-solid fa-cart-plus cart"></i></Link>
            </div>


            <div className="pro">
                <img src={productf8} alt=""/>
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
                <Link to="/"><i className="fa-solid fa-cart-plus cart"></i></Link>
            </div>


        </div>
    </section> 

    </div>
  )
}

export default FeaturedProducts