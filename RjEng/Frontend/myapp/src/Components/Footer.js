import React from 'react'
import { Link } from 'react-router-dom'
import { FaGoogle,FaInstagram,FaYoutube,FaWhatsapp } from "react-icons/fa";
const Footer = () => {
  return (
    <div>
      <div class='footer-footer '>
        <div class='container'>
        <div class='row'>
          <div class='col-12 col-sm-12 col-md-4 col-lg-4 mt-4'>
            <Link to='/' class='text-decoration-none'>
            <img src='./Images/logo1.jpeg' alt='' height={50} width={50} class='footer-img' />
            </Link>
            <p class='w-100 footer-p mt-3 ms-2'>RJ Engineering Fire Protection Safety is dedicated to providing reliable fire safety solutions to protect lives and property. The company offers services such as installation and maintenance of fire alarms, sprinkler systems, fire extinguishers, and other fire protection equipment. With a focus on quality, safety standards, and professional service, RJ Engineering ensures effective fire prevention and emergency preparedness for industries, commercial buildings, and residential areas.</p>
            <Link to='https://www.instagram.com/' >
            <FaInstagram class='text-decoration-none ms-3  icon12'/>
            </Link>
            <Link to='https://youtube.com/'>
            <FaYoutube class='ms-3  icon12'/>
            </Link>
            <Link to='https://wa.me/'>
            <FaWhatsapp class='ms-3  icon12'/>
            </Link>
            <Link to='https://share.google/'>
            <FaGoogle class='ms-3  icon12'/>
            </Link>
          </div>
          <div class='col-12 col-sm-12 col-md-4 col-lg-4 mt-4'>
            <h4 class='footer-h4'>ADDRESS</h4>
            <hr class='footer-divider' />
            <p class='footer-p'>RJ ENGINEERING<br></br><br></br>First floor,Site no 46,Drishrik plaza,Neralur,<br></br>Attibele Hobli,Anekal Taluk,<br></br> Bangalore 562107</p>
            <h4 class='footer-h'>Mob :</h4>
            <p class='footer-p'>+91 9606577402</p>
            <h4 class='footer-h'>Email :</h4>
            <p class='footer-p'>info@rjengineering.com</p>
            <p class='footer-p'>rajeshsebastianrj@gmail.com</p>
          </div>
          <div class='col-12 col-sm-12 col-md-4 col-lg-4 mt-4'> 
           <iframe src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3890.775135074839!2d77.728652!3d12.793102999999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTLCsDQ3JzM1LjIiTiA3N8KwNDMnNDMuMiJF!5e0!3m2!1sen!2sin!4v1773750078540!5m2!1sen!2sin" height="380" title='add' class='map' allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
          </div>
        </div>
        <div class='row'>
          <div class='col footer-2  mt-3 ms-3'>
          <p>Copyrights © 2026 RjEngineering. All Rights Reserved</p>
          </div>
        </div>
        </div>
      </div>
    </div>
    )
}

export default Footer