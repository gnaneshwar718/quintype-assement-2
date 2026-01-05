import React from 'react'
import FooterImage from "../../assets/images//CommonImages/footer-image.png"
import "./Footer.css"
function Footer() {
  return (
        <footer className="Footer">
            <img className = "footer-image" src ={FooterImage} alt = ""></img>
            <div className="footer-text">
        <p>
          About Us &nbsp; | &nbsp; Terms & Agreement &nbsp; | &nbsp; Town Links
          &nbsp; | &nbsp; Advertise &nbsp; | &nbsp; Community Publishers
        </p>

        <p className="copyright">
          Copyright © 2025 by Times Media Group, All Rights Reserved
        </p>
      </div>
    </footer>
  );
}

export default Footer;