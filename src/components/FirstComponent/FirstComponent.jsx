import firstimage from "../../assets/images//CommonImages/firstimage.avif";
import facebook from "../../assets/images//CommonImages/facebook-icon.jpg";
import linkedin from "../../assets/images//CommonImages/linkdin.jpg";
import insta from "../../assets/images//CommonImages/insta.jpg";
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