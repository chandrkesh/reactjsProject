import React from "react";
import Profile from "./Profile";
import ProfileClass from "./ProfileClass";

// const About = () => {
//     return (
//         <div>
//             <h1 style={{ textAlign:"center" }}>About pages</h1>
//             <Profile name="Chandrkesh Kushwaha" email="chandrkesh@gmail.com" address="Bharhe chaura bhatni deoria uttar pradesh pin (274701)"/>
//             <ProfileClass city="Gorakhpur" state="Uttar Pradesh" countery="India"/>
//         </div>
//     )
// }
//export default About;

class About extends React.Component{
   constructor(){
        super()
        console.log("About constructor function call");
        this.state= {
            count:0,
        };
   }

   componentDidMount(){
        console.log("About componentDidMount function call");
        this.setState({
            count:this.state.count+1,
        })
        //console.log(this.state.count);
   }

   render(){
    console.log("About render function call");
       return (
        <div>
            <h1 style={{ textAlign:"center" }}>About pages</h1>
            <Profile name="Chandrkesh Kushwaha" email="chandrkesh@gmail.com" address="Bharhe chaura bhatni deoria uttar pradesh pin (274701)"/>
            <ProfileClass city="Gorakhpur" state="Uttar Pradesh" countery="India"/>
            <ProfileClass city="Gorakhpur" state="Uttar Pradesh" countery="India"/>
        </div>
       )
   }
   //1 About constructor function call
   //2  About render function call
   //3 profile function component call
   //4 ProfileClass construct fuction call
   //5 ProfileClass render fuction call
   //6 ProfileClass construct fuction call
   //7 ProfileClass render fuction call
   //8  ProfileClass componentDidMount fuction call
   //9  ProfileClass componentDidMount fuction call
   //10 About componentDidMount function call
   //11 profile fucntion component useEffect function call
}

export default About;