const inlineCss = {"display": "flex"};
const Navbar = () => {
  return (
    <div className="navbar">
      <h1>Logo</h1>
      <ul className="menu_items" style={inlineCss}>
        <li>MEN</li>
        <li>WOMEN</li>
        <li>KID</li>
        <li>CART</li>
      </ul>
    </div>
  );
};

export default Navbar;  // default exports