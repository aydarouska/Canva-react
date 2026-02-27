import React from 'react'
import { b1, b2, b3,b4,b5,b6,b7 } from '../assets'
import { Link } from 'react-router-dom'

const Blog = () => {
  return (
    <div>
      


    <section id="page_header" className="blog_header">
        
        <h2>#ReadMore</h2>
        <p>Read All Case Studies About Our Products!</p>
    </section>
    

    
    <section id="blog">
        <div className="blog-box">
            <div className="blog-imag">
                <img src={b1} alt=""/>
            </div>

            <div className="blog-details">
                <h4>The Cotton-Jesrey Zip-UP Hoodie</h4>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque culpa fuga laborum velit aut, ut, hic ducimus nesciunt temporibus commodi placeat earum, doloremque deserunt. Aliquam animi explicabo cupiditate optio! Maiores.</p>
                <Link to="/blog-details">CONTINUE READING</Link>
            </div>
            <h1>13/01</h1>
        </div>

        <div className="blog-box">
            <div className="blog-imag">
                <img src={b2} alt=""/>
            </div>

            <div className="blog-details">
                <h4>The Cotton-Jesrey Zip-UP Hoodie</h4>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque culpa fuga laborum velit aut, ut, hic ducimus nesciunt temporibus commodi placeat earum, doloremque deserunt. Aliquam animi explicabo cupiditate optio! Maiores.</p>
                <Link to="/blog-details">CONTINUE READING</Link>
            </div>
            <h1>13/01</h1>
        </div>

        <div className="blog-box">
            <div className="blog-imag">
                <img src={b3} alt=""/>
            </div>

            <div className="blog-details">
                <h4>The Cotton-Jesrey Zip-UP Hoodie</h4>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque culpa fuga laborum velit aut, ut, hic ducimus nesciunt temporibus commodi placeat earum, doloremque deserunt. Aliquam animi explicabo cupiditate optio! Maiores.</p>
                <a href="#">CONTINUE READING</a>
            </div>
            <h1>13/01</h1>
        </div>

        <div className="blog-box">
            <div className="blog-imag">
                <img src={b3} alt=""/>
            </div>

            <div className="blog-details">
                <h4>The Cotton-Jesrey Zip-UP Hoodie</h4>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque culpa fuga laborum velit aut, ut, hic ducimus nesciunt temporibus commodi placeat earum, doloremque deserunt. Aliquam animi explicabo cupiditate optio! Maiores.</p>
                <a href="#">CONTINUE READING</a>
            </div>
            <h1>13/01</h1>
        </div>

        <div className="blog-box">
            <div className="blog-imag">
                <img src={b4} alt=""/>
            </div>

            <div className="blog-details">
                <h4>The Cotton-Jesrey Zip-UP Hoodie</h4>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque culpa fuga laborum velit aut, ut, hic ducimus nesciunt temporibus commodi placeat earum, doloremque deserunt. Aliquam animi explicabo cupiditate optio! Maiores.</p>
                <a href="#">CONTINUE READING</a>
            </div>
            <h1>13/01</h1>
        </div>

        <div className="blog-box">
            <div className="blog-imag">
                <img src={b5} alt=""/>
            </div>

            <div className="blog-details">
                <h4>The Cotton-Jesrey Zip-UP Hoodie</h4>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque culpa fuga laborum velit aut, ut, hic ducimus nesciunt temporibus commodi placeat earum, doloremque deserunt. Aliquam animi explicabo cupiditate optio! Maiores.</p>
                <Link to="/blog-details">CONTINUE READING</Link>
            </div>
            <h1>13/01</h1>
        </div>

        <div className="blog-box">
            <div className="blog-imag">
                <img src={b6} alt=""/>
            </div>

            <div className="blog-details">
                <h4>The Cotton-Jesrey Zip-UP Hoodie</h4>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque culpa fuga laborum velit aut, ut, hic ducimus nesciunt temporibus commodi placeat earum, doloremque deserunt. Aliquam animi explicabo cupiditate optio! Maiores.</p>
                <Link to="/blog-details">CONTINUE READING</Link>
            </div>
            <h1>13/01</h1>
        </div>

        <div className="blog-box">
            <div className="blog-imag">
                <img src={b7} alt=""/>
            </div>

            <div className="blog-details">
                <h4>The Cotton-Jesrey Zip-UP Hoodie</h4>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque culpa fuga laborum velit aut, ut, hic ducimus nesciunt temporibus commodi placeat earum, doloremque deserunt. Aliquam animi explicabo cupiditate optio! Maiores.</p>
                <Link to="/blog-details">CONTINUE READING</Link>
            </div>
            <h1>13/01</h1>
        </div>
        

    </section>
    
  
 
    <section id="Pagination" className="section-p1">
    <Link to="/">1</Link>
    <Link to="/">2</Link>
    <Link to="/"><i className="fa-solid fa-arrow-right"></i></Link>
    </section>
    




    </div>
  )
}

export default Blog