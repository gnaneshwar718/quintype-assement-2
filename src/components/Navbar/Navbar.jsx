import "./Navbar.css";
import searchLogo from "../../assets/images/CommonImages/searchLogo.svg";
import moon from "../../assets/images//CommonImages/moon.svg";
import hamburger from "../../assets/images//CommonImages/hamburger.svg";
import { useState } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <nav>
        <ul className={open ? "menu-open" : ""}>
          <li>TOWNS</li>
          <li>LIFESTYLE</li>
          <li>BUSINESS</li>
          <li>PEOPLE</li>
          <li>OPINION</li>
          <li>SPORTS</li>
          <li>EVENTS</li>
          <li>DIRECTORY</li>
          <li>SUBMIT A STORY</li>

          <li className="icon-row">
            <img src={searchLogo} alt="search" />
            <img
              src={hamburger}
              alt="hamburger"
              onClick={() => setOpen(!open)}
            />
            <img src={moon} alt="moon" />
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default Navbar;
