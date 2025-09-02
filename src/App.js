import React from "react";
import ReactDOM from "react-dom/client";
import Navbar from "./components/Navbar";  //default export
import { ProductCart } from "./components/ProductCart"; // named export


const App = () => {
  return (
    <div>
      <Navbar />
      <ProductCart />
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
