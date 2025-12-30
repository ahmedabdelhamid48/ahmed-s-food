// import { useState } from "react";
// import "./RegisterPopup.css";
// import { assets } from "../../assets/assets";

// const RegisterPopup = ({ setShowRegister }) => {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");

//   const handleRegister = (e) => {
//     e.preventDefault();

//     if (!name || !email || !password) {
//       setError("All fields are required.");
//       return;
//     }

//     // جلب الإيميلات من localStorage
//     const storedEmails = JSON.parse(localStorage.getItem("emails")) || [];

//     // التحقق إذا الإيميل موجود مسبقًا
//     if (storedEmails.includes(email)) {
//       setError("Email already registered.");
//       return;
//     }

//     // إضافة الإيميل الجديد في localStorage
//     storedEmails.push(email);
//     localStorage.setItem("emails", JSON.stringify(storedEmails));

//     alert("Account created successfully!");
//     setShowRegister(false);
//   };

//   return (
//     <div className="register-popup">
//       <form className="register-popup-container" onSubmit={handleRegister}>
//         <div className="register-popup-title">
//           <h2>Sign Up</h2>
//           <img
//             onClick={() => setShowRegister(false)}
//             src={assets.cross_icon}
//             alt="Close"
//           />
//         </div>
//         <div className="register-popup-inputs">
//           <input
//             type="text"
//             placeholder="Your Name"
//             required
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//           />
//           <input
//             type="email"
//             placeholder="Your Email"
//             required
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />
//           <input
//             type="password"
//             placeholder="Your Password"
//             required
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//           />
//         </div>
//         <button type="submit">Create Account</button>
//         {error && <p className="error">{error}</p>}
//         <p>
//           Already have an account?{" "}
//           <span onClick={() => setShowRegister(false)}>Login Here</span>
//         </p>
//       </form>
//     </div>
//   );
// };
// LoginPopup.propTypes = {
//   setShowLogin: PropTypes.func.isRequired,
// };

// export default RegisterPopup;
