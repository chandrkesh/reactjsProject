import React from "react";

class ProfileClass extends React.Component {
    // class component is class which extends react component and which has construct and render method and render method is return of some jsx
    constructor(props){
        super(props)
        this.state = {
            count:0
        };
        console.log("ProfileClass construct fuction call");
    }
    increment = ()=> {
       
        this.setState({count:this.state.count+1});
        console.log(this.state.count);
    };

    componentDidMount(){
       console.log("ProfileClass componentDidMount fuction call");
    }

    render(){
        // render method is use to return somme pice of jsx 
        console.log("ProfileClass render fuction call");
        return (
            <div style={{ "border": "3px solid black","textAlign": "center","alignItems" :"center",marginTop:"10px" }}>
                <h1>Class Components</h1>
                <p>City : {this.props.city}</p>
                <p>State : {this.props.state}</p>
                <p>Countery : {this.props.countery}</p>
                <p>Count : {this.state.count}</p>
                {/* <button onClick={this.increment} style={{ "marginBottom":"10px" }}>Increment</button> */}
                <button onClick={()=>{this.setState({count:this.state.count+1})}} style={{ "marginBottom":"10px" }}>Increment</button>

            </div>
        )
    }
}
export default ProfileClass;