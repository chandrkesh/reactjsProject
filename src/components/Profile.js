import { useState } from "react";

const Profile = (props) =>{
    const {name,email,address} = props;
    const [count ,setCount] = useState(0)
    return ( 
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