import { useEffect, useState } from "react";
import { Product } from "./Product";
import Skeleton1 from "./Skeleton1";
import { Link } from "react-router-dom";
//named export
export const ProductCart = () => {
  const [listOfProduct,setListOfProduct] = useState([]);
  const [filterProductData,setFilterProductData] = useState([]);
  const [searchText,setSearchText] = useState("");
  useEffect(()=>{
      fetchData();

    //clean-up in function component 
    const timer= setInterval(() => {
      console.log("Clean-up in function component");
    }, 3000);

    // ye return function clean-up karane ke kam aata hai
    
    return () => {
        clearInterval(timer);
    }
  },[]);

  const fetchData = async () => {
    const data = await fetch("https://fakestoreapi.com/products");
    const resData = await data.json();
    setListOfProduct(resData);
    setFilterProductData(resData);
    //console.log(resData);//

    // if(listOfProduct.length ===0){
    //   return <Skeleton1/>
    // }
  }

  return listOfProduct.length===0 ? <Skeleton1/> :(
    <div>
      <div className="mt-10 flex mx-5 space-x-10">
        <div>
          <input className="border border-gray-700 px-2 py-2" type="text" onChange={(e)=> setSearchText(e.target.value) } value={searchText} />
          <button onClick={()=>{
            const filterData = listOfProduct.filter((product)=>{
              return  product.title.toLowerCase().includes(searchText.toLowerCase());
            }) 
            //console.log(filterData);
            setFilterProductData(filterData);
          }} className="bg-purple-600 px-6 py-2 rounded-sm text-white mx-2 space-x-2">Search</button>
        </div>
        
        <button
        onClick={() => {
          //console.log("click on top rated button")
          const filteredProduct = listOfProduct.filter(product => product.rating.rate>=4);
          //setListOfProduct(filteredProduct);
          setFilterProductData(filteredProduct);
          
        }}
        className="bg-purple-600 px-6 py-2 rounded-sm text-white">
        Top Rated Product
      </button>
      </div>

      
      <div className="max-w-7xl mx-auto grid grid-cols-5 gap-5 mt-10">
        {filterProductData.map((product, index) => {
          //console.log(product);
         //return <Product key={product.id} product={product} />; // commet for use link for open product details page
        return <Link key={product.id} to={`/product_details/${product.id}`} className="product_link" >
          <Product product={ product}/>
          </Link>
        })}
      </div>
    </div>
  );
}