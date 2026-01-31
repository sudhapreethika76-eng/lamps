import React from 'react';
import { Link } from 'react-router-dom'; 
import icon from '../assets/images/imgicon1.jpg';    
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';


import image1 from '../assets/images/cimg1.jpg';
import image2 from '../assets/images/cimg2.avif';
import image3 from '../assets/images/cimg3.jpg';

import image4 from '../assets/images/img4.jpg';
import image5 from '../assets/images/img5.jpg';
import image6 from '../assets/images/img8.avif';
import image7 from '../assets/images/img7.avif';

import image8 from '../assets/images/img13.jpg';
import image9 from '../assets/images/img5.jpg';
import image10 from '../assets/images/img10.jpg';
import image11 from '../assets/images/img11.avif';
import image12 from '../assets/images/img12.jpg';

import image13 from '../assets/images/img14.jpg';
import image14 from '../assets/images/img18.jpg';








function Home()
 {
  return (
    <>
         <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
  style={{ backgroundColor: 'lightpink' }}

>
  <div className="container-fluid">
  
    <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
      <img
        src={icon}
        alt="logo"
        className="img-fluid me-2"
        loading="eager"
        style={{ width: "45px", height: "45px", borderRadius: "10px" }}
      />
      ELITE LAMPS
    </Link>

  
    <button
      className="navbar-toggler bg-white mx-1"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#mainNavbar"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

  
    <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
      <ul className="navbar-nav align-items-lg-center">
        <li className="nav-item mx-2">
          <Link to="/Home" className="nav-link text-white d-flex align-items-center">Home</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/shop" className="nav-link text-white d-flex align-items-center">Our Product</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/about" className="nav-link text-white d-flex align-items-center">About Us</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/contact" className="nav-link text-white d-flex align-items-center">Get in Touch</Link>
        </li>
        

      </ul>
    </div>
  </div>
</nav>


<h3> Brighten Every Corner of Your Home </h3>
      
<div id="carouselExampleIndicators" className="carousel slide" data-bs-ride="carousel">
  <div className="carousel-indicators">
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
  </div>
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img src={image1} className="d-block w-100" alt="grocery"/>
    </div>
    <div className="carousel-item">
      <img src={image2} className="d-block w-100" alt="grocery"/>
    </div>
    <div className="carousel-item">
      <img src={image3} className="d-block w-100" alt="grocery"/>
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
<h5> Light That Transforms Your Space</h5>
<h6>Illuminate your home with thoughtfully designed lamps that bring warmth, comfort, and style to every corner.</h6>

<div className="text-center">
            <button type="submit" class="btn btn-primary px-5">
              Shop now
            </button>
            </div>
      
           
      



<section className="categories">
  <h4>TOP CATEGORIES</h4>

  <div className="category-grid">

    <div className="card">
      <img src={image8} className="img-fluid rounded circle" alt="light"/>
      
      <p>Pendant light</p>
    </div>

    <div className="card">
      <img src={image9} className="img-fluid rounded circle" alt="light"/>
      
      <p>Glass pendant</p>
    </div>

    <div className="card">
      <img src={image10} className="img-fluid rounded circle" alt="light"/>
      
      <p>Blue Hanging Lamp</p>
    </div>

    <div className="card">
      <img src={image11} className="img-fluid rounded circle" alt="light"/>
      
      <p>Decorative light</p>
    </div>

    <div className="card">
      <img src={image12} className="img-fluid rounded circle" alt="light"/>
      
      <p>Dining light</p>
    </div>

  </div>
</section>



<h5>
🏠 Home Lighting</h5>
<p>
Perfect lighting solutions to make every room warm, comfortable, and stylish.
Includes table lamps, bedside lamps, and decorative lights.</p>
<h5>
📚 Study & Work Lamps</h5>
<p>
Designed for focus and productivity with eye-friendly brightness.
Ideal for study rooms, offices, and workspaces.
</p>
<h5>
✨ Decorative Lamps</h5>
<p>
Statement pieces that add elegance and character to your interiors.
Perfect for living rooms, corners, and festive décor.
</p>

<h5>
🪔 Traditional Lamps</h5>
<p>
Inspired by culture and heritage with a timeless charm.
Ideal for pooja rooms, festivals, and traditional homes.
</p>








<div className="container mt-3">
  <div className="row align-items-center">
    <h4> OUR PRODUCTS</h4>

<div className="container mt-5 mb-5">
  <div className="row">
<div className="col-sm-3 mb-5">
  <img src={image4} className="img-fluid rounded circle" alt="donut"/>
  <h5 class="cart">LUMA LIGHT</h5>
                     <a href="#"class= "btn btn-primary px-3 py-1 mb-2">₹640</a>
</div>

  <div className="col-sm-3 mb-5">
  <img src={image5} className="img-fluid rounded circle" alt="donut"/>
  <h5 class="cart">AURA LAMP</h5>
                     <a href="#"class= "btn btn-primary px-3 py-1 mb-2">₹770</a>
  
  </div>
   <div className="col-sm-3 mb-5">
  <img src={image6} className="img-fluid rounded circle" alt="donut"/>
  <h5 class="cart"> SPARK LAMP</h5>
                     <a href="#"class= "btn btn-primary px-3 py-1 mb-2">₹630</a>
  </div>
 <div className="col-sm-3 mb-5">
  <img src={image7} className="img-fluid rounded circle" alt="donut"/>
  <h5 class="cart">AMBIENT LIGHT</h5>
                     <a href="#"class= "btn btn-primary px-3 py-1 mb-2">₹660</a>

  </div>
</div>
</div>
</div>
</div>







 <section className="py-5">
  <div className="container">
    <div className="row justify-content-center">
      <div className="col-lg-6 col-md-8">

        <h2 className="text-center mb-4">Get support</h2>
        <p className="text-center text-muted mb-4">
        </p>

        <form>
        
          

          <div className="mb-3">
            <label className="form-label">Phone Number</label>
            <input type="tel" class="form-control" placeholder="Enter your phone number"/>
          </div>


          <div className="mb-3">
            <label className="form-label">Lamp type</label>
            <select className="form-select">
              <option selected>Choose your lamp</option>
              <option>Table lamp</option>
              <option>Floor lamp</option>
              <option>study lamp</option>
              <option>Other</option>
            </select>
          </div>

    
          

        
          <div className="text-center">
            <button type="submit" class="btn btn-dark px-5">
              Send Message
            </button>
          </div>
        </form>

      </div>
    </div>
  </div>
  </section>



<section className="container my-5">

  <h4 className="text-center mb-4 fw-bold">Follow us on Instagram</h4>

  <div className="row g-3 justify-content-center">

    
    <div className="col-6 col-sm-4 col-md-3">
      <img src={image13} className="img-fluid rounded" alt="Instagram 1"/>
    </div>

    
    <div className="col-6 col-sm-4 col-md-3">
      <img src={image14} className="img-fluid rounded" alt="Instagram 2"/>
    </div>

  
    

  </div>
  
</section>













        

     <footer class="footer">
    <div class="footer-container">

        <div class="footer-col">
            <h4>About us</h4>
            <p> Good lighting changes everything...
            </p>
        </div>

        <div class="footer-col">
            <h4>Categories</h4>
            <ul>
                <li><a href="#">Table lamps</a></li>
                <li><a href="#">Floor lamps</a></li>
                <li><a href="#">Decorative lamps</a></li>
                <li><a href="#">Traditional lamps</a></li>
                
    
            </ul>
        </div>

        <div class="footer-col">
            <h4>social media</h4>
            <p>Email:lamp@gmail.com</p>
            <p>Phone:9856711133</p>
             <p>Twitter </p>
        </div>


    </div>
</footer> 
              
    
  
      

        

    

</>
    );
}

export default Home;








    


     