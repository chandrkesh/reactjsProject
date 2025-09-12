import React from "react";

class ProfileClass extends React.Component {
    // class component is class which extends react component and which has construct and render method and render method is return of some jsx
    constructor(props){
        super(props)
        this.state = {
            count:0,
            userDetails:null,
        };
        console.log("ProfileClass construct fuction call");
    }
    increment = ()=> {
       
        this.setState({count:this.state.count+1});
        console.log(this.state.count);
    };

    async componentDidMount(){
        // componentDidMount() function tab call hota hai jab api aur dom manipulate hota hai
       console.log("ProfileClass componentDidMount fuction call");
       const data = await fetch("https://api.github.com/users/chandrkesh");
       const resData = await data.json();
       //console.log(resData);
       this.setState({userDetails:resData});

       //// for use clean-up porpose this code 
        this.timer= setInterval(()=>{
           console.log("Clean-up timer in class components");
        },1000);
    }

    componentDidUpdate(){
        //componentDidUpdate function tab call hota hai jab state ki value change hota hai
       console.log("ProfileClass componentDidUpdate function call"); 
       
    }

    componentWillUnmount(){
        //componentWillMountfunction  tab call hota hai jab hum is page ko live karte hai
        console.log("ProfileClass componentWillUnmount function call");

        // clean-up timer here 
       clearInterval(this.timer);
    }

    render(){
        // render method is use to return somme pice of jsx 
        console.log("ProfileClass render fuction call");
        if(this.state.userDetails===null){
            return (
                <h1>Loding Data.....</h1>
            )
        }
        const {login,avatar_url} = this.state.userDetails;
        return (
            <div style={{ "border": "3px solid black","textAlign": "center","alignItems" :"center",marginTop:"10px" }}>
                <h1>Class Components</h1>
                <p>City : {this.props.city}</p>
                <p>State : {this.props.state}</p>
                <p>Countery : {this.props.countery}</p>
                <p>Count : {this.state.count}</p>
                {/* <button onClick={this.increment} style={{ "marginBottom":"10px" }}>Increment</button> */}
                <button onClick={()=>{this.setState({count:this.state.count+1})}} style={{ "marginBottom":"10px" }}>Increment</button>
                <div style={{ "border":"1px solid red","paddingLeft":"3px","marginBottom":"10px",textAlign:"center","alignItems":"center" }}>
                   <p>User Gihub Details</p>
                   <p>User Name : {login}</p>
                   <p>Image : <img src={avatar_url} style={{ "width":"100px" }}></img></p>
                </div>

            </div>
        )
    }
}
export default ProfileClass;