import { useState } from "react";
import { Link } from "react-router-dom";

const inlineCss = {"display": "flex"};
const Navbar = () => {
  const [btnName,setBtnName] = useState("Light");
  return (
    <div className="navbar">
      <h1><Link to="/">Logo</Link></h1>
      <ul className="menu_items" style={inlineCss}>
        {/* <li><a href="/men">MEN</a></li>  // anker tag use karte hai to page reload hota hai */}
        <li><Link to="/men">Men</Link></li>
        <li><Link to="/women">WOMEN</Link></li>
         <li><Link to="/grocery">GROCERY</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/kid">KID</Link></li>
        <li><Link to="/cart">CART</Link></li>
        <button onClick={()=>{
          btnName ==="Light"?setBtnName("Dark"):setBtnName("Light");
        }}>{btnName}</button>
      </ul>
    </div>
  );
};

export default Navbar;  // default exports