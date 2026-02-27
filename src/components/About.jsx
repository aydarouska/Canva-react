import React from 'react'
import { a6, video1,f1,f2,f3,f4,f5,f6 } from '../assets'
import { Link } from 'react-router-dom'

const About = () => {
  return (
<div>
      

    
      <div id="page_header" className="about_header">
        
        <h2>#KnowUs</h2>
        <p>Read All Case Studies About Our Products!</p>
      </div>

   
      <div id="about_head" className="section-p1 ">
        <img src={a6} alt=""/>
        
            <div>
            <h2>Who Are You ?</h2>
            <p>
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quas facere reprehenderit, impedit molestiae consequuntur nam quae rerum dignissimos quis non exercitationem, itaque distinctio eaque voluptates aliquid soluta perspiciatis maiores rem!
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quas facere reprehenderit, impedit molestiae consequuntur nam quae rerum dignissimos quis non exercitationem, itaque distinctio eaque voluptates aliquid soluta perspiciatis maiores rem!
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quas facere reprehenderit, impedit molestiae consequuntur nam quae rerum dignissimos quis non exercitationem, itaque distinctio eaque voluptates aliquid soluta perspiciatis maiores rem!
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quas facere reprehenderit, impedit molestiae consequuntur nam quae rerum dignissimos quis non exercitationem, itaque distinctio eaque voluptates aliquid soluta perspiciatis maiores rem!
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quas facere reprehenderit, impedit molestiae consequuntur nam quae rerum dignissimos quis non exercitationem, itaque distinctio eaque voluptates aliquid soluta perspiciatis maiores rem!
            </p>
            <abbr title="">
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quas facere reprehenderit, impedit molestiae consequuntur nam quae rerum dignissimos quis non exercitationem, itaque distinctio eaque voluptates aliquid soluta perspiciatis maiores rem!

            </abbr>
            
            <marquee bgcolor="aqua" loop="-1" scrollamount="5" width="100%">
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quas facere reprehenderit, impedit molestiae consequuntur nam quae rerum dignissimos quis non exercitationem, itaque distinctio eaque voluptates aliquid soluta perspiciatis maiores rem!
            </marquee>
            </div>
       
            

      </div>

     


    
      <div id="about_app"  className="section-p1 ">
      <h1>Download Our <Link to="/">App</Link> </h1>
     

      <div className="video" >
        <video autoplay muted loop src={video1}></video>
      </div>

      </div>
   


    
      <div id="Features" className="section-p1">
    <div className="fe-box">
        <img src={f1} alt="Free Shipping"/>
        <h6>Free Shiping</h6>
    </div>

    <div className="fe-box">
        <img src={f2} alt="Online Order"/>
        <h6>Online Order</h6>
    </div>

    <div className="fe-box">
        <img src={f3} alt="Save Money"/>
        <h6>Save Money</h6>
    </div>

    <div className="fe-box">
        <img src={f4} alt="Promotions"/>
        <h6>Promotions</h6>
    </div>

    <div className="fe-box">
        <img src={f5} alt="Happy Sale"/>
        <h6>Happy Sale</h6>
    </div>

    <div className="fe-box">
        <img src={f6} alt="24/7 Support"/>
        <h6>24/7 Support</h6>
    </div>


      </div>
    





</div>
  )
}

export default About