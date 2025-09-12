import React, { Suspense,lazy } from "react";
import ReactDOM from "react-dom/client";
import Navbar from "./components/Navbar";  //default export
import { ProductCart } from "./components/ProductCart"; // named export
import { createBrowserRouter,RouterProvider,Outlet } from "react-router-dom"; 
import Kid from "./components/Kid";
import Men from "./components/Men";
import Cart from "./components/Cart";
import Women from "./components/Women";
import Error from "./components/Error";
import ProductDetail from "./components/ProductDetails";
//import About from "./components/About";
//import Grocery from "./components/Grocery"; //normal import na karke hum lazy me dalenge 

const About = lazy(()=> import('./components/About'));
const Grocery = lazy(() => import('./components/Grocery'));

const App = () => {
  return (
    <div>
      <Navbar />
      {/* <ProductCart />  // comment for use outlet here for multiple page use navbar*/}
      <Outlet/>
    </div>
  );
};
const appRouter = createBrowserRouter([
  {
    path:"/",
    element:<App/>,
    errorElement:<Error/>,
    children:[
      {
        path:"/",
        element:<ProductCart/>
      },
      {
        path:"/Kid",
        element:<Kid/>
      },
      {
        path:"/men",
        element:<Men/>
      },
      {
        path:"/women",
        element:<Women/>
      },
      {
        path:"/grocery",
        element:<Suspense fallback={<h1>Loading .......</h1>}><Grocery/></Suspense>
      },
      {
        path:"/cart",
        element:<Cart/>
      },
      {
        path:"/product_details/:productId",
        element:<ProductDetail/>
      },
      {
        path:"/about",
        element:<Suspense fallback={<h1 style={{ textAlign:"center","alignItems":"center" }}>Loading.....</h1>}><About/></Suspense>
      }
    ]

  },
  // {
  //   path:"/Kid",
  //   element:<Kid/>
  // },
  // {
  //   path:"/men",
  //   element:<Men/>
  // },
  // {
  //   path:"/women",
  //   element:<Women/>
  // },
  // {
  //   path:"/cart",
  //   element:<Cart/>
  // }
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
//root.render(<App />); //for simple render without router
root.render(<RouterProvider router={appRouter}/>)
