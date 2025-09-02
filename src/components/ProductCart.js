import { productData } from "../utils/constant";
import { Product } from "./Product";
//named export
export const ProductCart = () => {
  return (
  <div className="product_cart">
      {
        productData.map((product,index) =>{
          return (
            <Product key={product.id} product={product}/>
          )
        })
      }
  </div>
  );
};