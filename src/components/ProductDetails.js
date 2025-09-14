import { useEffect,useState } from "react";
import { useParams } from "react-router";
import useGetSingleProduct from "../hook/useGetSingleProduct";
const ProductDetail = () => {
   // const [singleProduct,setSingleProduct] = useState(null);
    const {productId} = useParams();
   /* useEffect(()=>{
       fetchData();
    },[]);
    const fetchData = async () =>{
        // const data = await fetch(`https://fakestoreapi.com/products/${productId}`);
        // const resDta = await data.json();
        //setSingleProduct(resDta);
       // console.log(singleProduct);
        try {
            const response = await fetch(`https://fakestoreapi.com/products/${productId}`);
            
            if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            setSingleProduct(data);
        } catch (error) {
            console.error("Failed to fetch product:", error);
        }
       
    }
    */
   /// use single resposbility principal
   // call custom hook here
   const singleProduct = useGetSingleProduct(productId);
    if(singleProduct===null){
        return <div style={{"display":"flex","justifyContent":"center","alignItems":"center","height":"80vh",fontSize:"24px" }}>
            <div style={{fontWeight: 'bold',}}><strong>Loding......</strong></div>
        </div>
    }
       
    //const [image,price,description,rate,category,title] = singleProduct;
    return singleProduct === null ? <div style={styles.container}>Loding....</div> :(
        // <div className="product_details_div" style={{ "display":"flex","padding":"20px","gap":"30px" }}>
        <div className="flex p-5 gap-8">
            
            <img src={singleProduct.image} alt={singleProduct.title} style={styles.image}/>
            <div style={details}>
                <h2>{singleProduct.title}</h2>
                <p><strong>Price:</strong> ${singleProduct.price}</p>
                <p><strong>Description:</strong> {singleProduct.description}</p>
                <p><strong>Category:</strong> {singleProduct.category}</p>
                <p><strong>Rating:</strong> {singleProduct.rating.rate}</p>
                <button style={styles.button}>Add to Cart</button>
            </div>
        </div>
    )
};
const details={
    mawWidth:"600px"
   };
const styles = {
   container:{
    display :"flex",
    padding:"20px",
    gap:"20px"
   },
   image:{
    width:"300px",
    height:"auto",
    objectFit:"contain"
   },
//    details:{
//     mawWidth:"600px"
//    },
   button:{
    marginTop: '20px',
    padding: '10px 20px',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    cursor: 'pointer'
   }
}
export default ProductDetail;