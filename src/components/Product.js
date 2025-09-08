import { Link } from "react-router-dom";
// named export
export const Product = ({product}) => {
 // const Product = ({name,rating,price}) => {  // destructure props other way
  //console.log(product);
  const {title,rating,price,image} = product // destructuring props here
  return (
    <div className="product">
      <img style={{ "width":"100px" }} className="product_img" src={image}/>
      {/* <h1>{props.name}</h1> */}
      <h1>{title}</h1>
      <p>{rating.rate} rating</p>
      <p>Price: {price}</p>
      <button className="show_product_details_butt">Show Product Details</button>
      {/* <Link to={`/product_details/${product.id}`}><button className="show_product_details_butt">Show Product Details</button></Link> */}
    </div>
  );
};