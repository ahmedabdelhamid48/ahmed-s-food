import { useState } from "react";
import "./LoginPopup.css";
import { assets } from "../../assets/assets";
import PropTypes from "prop-types";

const LoginPopup = ({ setShowLogin }) => {
  const [currState, setCurrState] = useState("Login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleAuth = (e) => {
    e.preventDefault();

    // جلب الإيميلات من localStorage
    const storedEmails = JSON.parse(localStorage.getItem("emails")) || [];

    if (currState === "Login") {
      // تسجيل الدخول
      if (storedEmails.includes(email)) {
        setError("");
        alert("Login Successful!");
        setShowLogin(false);
      } else {
        setError("Invalid email. Please try again.");
      }
    } else {
      // تسجيل حساب جديد
      if (storedEmails.includes(email)) {
        setError("Email already exists. Please log in.");
      } else {
        storedEmails.push(email);
        localStorage.setItem("emails", JSON.stringify(storedEmails));
        setError("");
        alert("Account created successfully!");
        setShowLogin(false);
      }
    }
  };

  return (
    <div className="login-popup">
      <form className="login-popup-container" onSubmit={handleAuth}>
        <div className="login-popup-title">
          <h2>{currState}</h2>
          <img
            onClick={() => setShowLogin(false)}
            src={assets.cross_icon}
            alt=""
          />
        </div>
        <div className="login-popup-inputs">
          {currState === "Login" ? null : (
            <input type="text" placeholder="Your Name" required />
          )}

          <input
            type="email"
            placeholder="Your Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Your Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button type="submit">
          {currState === "Sign Up" ? "Create Account" : "Login"}
        </button>
        {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}
        <div className="login-popup-condition">
          <input type="checkbox" required />
          <p>By Continuing, I Agree To The Terms Of Use & Privacy Policy</p>
        </div>
        {currState === "Login" ? (
          <p>
            Create A New Account?{" "}
            <span onClick={() => setCurrState("Sign Up")}>Click Here</span>
          </p>
        ) : (
          <p>
            Already Have An Account?{" "}
            <span onClick={() => setCurrState("Login")}>Login Here</span>
          </p>
        )}
      </form>
    </div>
  );
};
LoginPopup.propTypes = {
  setShowLogin: PropTypes.func.isRequired,
};

export default LoginPopup;
