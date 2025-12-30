import "./Navbar.css";
import { Link } from "react-router-dom";
import { assets } from "../../assets/assets";
import { useContext, useState } from "react";

import { StoreContext } from "../../context/StoreContext";

// eslint-disable-next-line react/prop-types
const Navbar = ({ setShowLogin }) => {
  const [menu, setMenu] = useState("home");
  const { getTotalCartAmount } = useContext(StoreContext);

  return (
    <div className="navbar">
    <Link to={"/"} className="logo-text">
    Ahmed’s Food
  </Link>
      <ul className="navbar-menu">
        <Link
          to="/"
          onClick={() => setMenu("home")}
          className={menu === "home" ? "active" : ""}
        >
          Home
        </Link>
        <Link 
    to="/menu" 
    onClick={() => setMenu("menu")} 
    className={menu === "menu" ? "active" : ""}
  >
    Menu
  </Link>
        <a
          href="#app-download"
          onClick={() => setMenu("mobile-app")}
          className={menu === "mobile-app" ? "active" : ""}
        >
          Mobile-App
        </a>
<Link
  to="/contact"
  onClick={() => setMenu("contact-us")}
  className={menu === "contact-us" ? "active" : ""}
>
  Contact Us
</Link>
      </ul>
      <div className="navbar-right">
        <img src={assets.search_icon} alt="" />
        <div className="navbar-search-icon">
          <Link to={"/cart"}>
            <img src={assets.basket_icon} alt="" />
          </Link>
          <div className={getTotalCartAmount() === 0 ? "" : "dot"}></div>
        </div>
        <button onClick={() => setShowLogin(true)}>sign in</button>
      </div>
    </div>
  );
};

export default Navbar;
