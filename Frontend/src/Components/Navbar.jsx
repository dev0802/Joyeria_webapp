import React from "react";
import { NavLink} from "react-router-dom";
// import Products from "./Products";
const Navbar = () => {
  return (
    <nav id="menu">
      <div className="container">
        <ul>
          <li className="nc"><NavLink to="/products">New collection</NavLink></li>
          <li className="nek"><NavLink to="/products">Necklaces</NavLink></li>
          <li className="earin"><NavLink to="/products">Earrings</NavLink></li>
          <li className="ring"><NavLink to="/products">Rings</NavLink></li>
          <li className="gc"><NavLink to="/products">Gift cards</NavLink></li>
          
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
