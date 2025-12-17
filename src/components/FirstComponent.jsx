import firstimage from "../assets/images/firstimage.avif";
// import searchLogo from "../assets/searchLogo.svg";
// import moon from "../assets/moon.svg";
// import hamburger from "../assets/hamburger.svg";
import facebook from "../assets/images/facebook-icon.jpg";
import linkedin from "../assets/images/linkdin.jpg";
import insta from "../assets/images/insta.jpg";
import  "./FirstComponent.css";

function FirstComponent() {

  return (
        <>
        <span class = "firstParent">
          <img  className = "first" src={firstimage} alt="firstimage" />
          <span class = "socialContainer">
          <span> <img  src={facebook} alt="facebook" /></span>
          <span> <img  src={insta} alt="insta" /></span>
          <span> <img  src={linkedin} alt="linkedin" /></span>   
          </span>
          </span>
        </>
  );
}
export default FirstComponent;