// import React from "react";
// import { Link } from "react-router-dom";
// // import Cart from "./Cart";
// // import { NavLink } from "react-router-dom";

// function Header() {
//   return (
//     <header id="header">
//       <div className="container">
//         <div id="logo">
//         <Link to="/">
//         <img src="/logo-joyeria.png" alt="logo" />
//         </Link>
//         </div>
//         <div className="right-links">
//           <ul>
//             <li><Link to="/cart">{}, $4 500.00</Link></li>
//             <li><Link to="/login"><span className="ico-account"></span>Account</Link></li>
//             <li><Link to="/"><span className="ico-signout"></span>Sign out</Link></li>
//           </ul>
//         </div>
//       </div>
//     </header>
//   );
// }

// export default Header;

// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";

// function Header() {
//   const [cartCount, setCartCount] = useState(0);
//   const [cartTotal, setCartTotal] = useState(0);

//   useEffect(() => {
//     const loadCart = async () => {
//       try {
//         const res = await fetch("http://localhost:5000/cart");
//         const data = await res.json();

//         // Count items
//         const count = data.reduce((sum, item) => sum + item.quantity, 0);
//         setCartCount(count);

//         // Total price
//         const total = data.reduce(
//           (sum, item) => sum + item.quantity * item.price,
//           0
//         );
//         setCartTotal(total);

//       } catch (err) {
//         console.error("Error fetching cart:", err);
//       }
//     };

//     loadCart();
//   }, []);

//   return (
//     <header id="header">
//       <div className="container">

//         <div id="logo">
//           <Link to="/">
//             <img src="/logo-joyeria.png" alt="logo" />
//           </Link>
//         </div>

//         <div className="right-links">
//           <ul>
//             <li>
//               <Link to="/cart">
//                 <span className="ico-products"></span>
//                 {cartCount} products, ₹{cartTotal}
//               </Link>
//             </li>

//             <li>
//               <Link to="/login"><span className="ico-account"></span>Account</Link>
//             </li>

//             <li>
//               <Link to="/"><span className="ico-signout"></span>Sign out</Link>
//             </li>
//           </ul>
//         </div>

//       </div>
//     </header>
//   );
// }

// export default Header;

import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Header() {
  const [cartCount, setCartCount] = useState(0);
  const [cartTotal, setCartTotal] = useState(0);

  const loadCart = async () => {
    try {
      const res = await fetch("http://localhost:5000/cart");
      const data = await res.json();

      const count = data.reduce((sum, item) => sum + item.quantity, 0);
      const total = data.reduce((sum, item) => sum + item.quantity * item.price, 0);

      setCartCount(count);
      setCartTotal(total);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadCart();
    

    // 🔥 Listen for events from other components
    window.addEventListener("cartUpdated", loadCart);

    return () => {
      window.removeEventListener("cartUpdated", loadCart);
    };
  }, []);

  return (
    <header id="header">
      <div className="container">
        <div id="logo">
          <Link to="/">
            <img src="/logo-joyeria.png" alt="logo" />
          </Link>
        </div>

        <div className="right-links">
          <ul>
            <li>
              <Link to="/cart">
                {cartCount} products, ₹{cartTotal}
              </Link>
            </li>
            <li><Link to="/login">Account</Link></li>
            <li><Link to="/">Sign out</Link></li>
          </ul>
        </div>
      </div>
    </header>
  );
}

export default Header;