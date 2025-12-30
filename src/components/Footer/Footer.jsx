import { assets } from "../../assets/assets";
import "./Footer.css";

const Footer = () => {
  return (
    <div className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-content-left">
          <h1>Ahmed’s Food</h1>
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sequi
            dolorem sunt quisquam laudantium sed non odio. Excepturi, dolorem
            fugiat praesentium, neque maxime tempora laudantium molestias
            cupiditate nulla temporibus accusantium placeat!
          </p>
          <div className="footer-social-icons">
            <img src={assets.facebook_icon} alt="" />
            <img src={assets.twitter_icon} alt="" />
            <img src={assets.linkedin_icon} alt="" />
          </div>
        </div>
        <div className="footer-content-center">
          <h2>COMPANY</h2>
          <ul>
            <li>Home</li>
            <li>About Us</li>
            <li>Delivery</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
        <div className="footer-content-right">
          <h2>GET IN TOUCH</h2>
          <ul>
            <li>+20 1277269248</li>
            <li>ahmedhamid5060@gmail.com</li>
          </ul>
        </div>
      </div>
      <hr />
      <p className="footer-copyright">
        Copyright 25/9/2025   Ahmed’s Food.com - All Right Reserved
      </p>
    </div>
  );
};

export default Footer;
