import { Link } from "react-router-dom";
// named export
export const Product = ({product}) => {
 // const Product = ({name,rating,price}) => {  // destructure props other way
  //console.log(product);
  const {title,rating,price,image} = product // destructuring props here
  return (
    <div className="flex flex-col items-center justify-center h-96 border border-gray-600 p-4 hover:bg-gray-200">
      <img className="w-32" src={image}/>
      {/* <h1>{props.name}</h1> */}
      <h1>{title}</h1>
      <p>{rating.rate} rating</p>
      <p>Price: {price}</p>
      <button className="rounded-brbg-blue-500 text-black px-4 py-2 mt-2 border border-blue-700 rounded hover:bg-blue-600">Show Product Details</button>
      {/* <Link to={`/product_details/${product.id}`}><button className="show_product_details_butt">Show Product Details</button></Link> */}
    </div>
  );
};