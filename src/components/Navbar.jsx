import "./Navbar.css";
// import firstimage from "../assets/firstimage.avif";
import searchLogo from "../assets/images/searchLogo.svg";
import moon from "../assets/images/moon.svg";
import hamburger from "../assets/images/hamburger.svg";
// import facebook from "../assets/facebook-icon.jpg";
// import linkedin from "../assets/linkdin.jpg";
// import insta from "../assets/insta.jpg";

function Navbar() {
  return (
  <div>


    <nav>
        
      <ul>
        <li>TOWNS</li>
        <li>LIFESTYLE</li>
        <li>BUSINESS</li>
        <li>PEOPLE</li>
        <li>OPINION</li>
        <li>SPORTS</li>
        <li>EVENTS</li>
        <li>DIRECTORY</li>
        <li>SUBMIT A STORY</li>
<li><img src={searchLogo} alt="searchLogo"></img>  
<img src={hamburger} alt="hamburger"></img>
<img src={moon} alt="moon"></img>    
 </li>
         </ul>
              
    </nav>
    </div>
  );
}
export default Navbar;