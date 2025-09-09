import { useEffect, useState } from "react";

const Profile = (props) =>{
    console.log("profile function component call");
    const {name,email,address} = props;
    const [count ,setCount] = useState(0)
    useEffect(()=>{
        console.log("profile fucntion component useEffect function call");
    },[])
    return ( 
       // console.log("profile function component call");
        <div style={{ "border":"1px solid black","textAlign":"center",alignContent:"center" }}>
            <h1>Function Components</h1>
            <p>Name : {name}</p>
            <p>Email : {email}</p>
            <p>Address : {address}</p>
            <p>Count : {count}</p>
            <button onClick={()=>{ setCount(count+1)}} style={{ "marginBottom":"10px" }}>Increment Button</button>
        </div>
    )
}
export default Profile;