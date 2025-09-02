       import React from "react";
       import ReactDOM from "react-dom/client";
       const name = "chandrkesh kushwaha" ;
       const email = "chandrkesh.1995@gmail.com";
       const phone = "8800202819";
       const Heading = <h1>Hello Heading 1 from jsx</h1>
       const Heading2 = () => {
          return <h2>Heading 2 from jsx  </h2>
       };
       const AddressDetails = () => {
          return <p><b>Address : </b>bharhe Chaura Bhatni Deoria Uttar Pradesh Pin @74701</p>
       };
        const jxsHeading = (

            <div id="user_information">
                <p><b>Name : </b> {name}</p>
                <p><b>Email : </b> {email}</p>
                <p><b>Phone : </b> {phone}</p>
                <Heading2/>             {/*call component here*/}
                 <Heading2> </Heading2> {/*call component here*/}
                 {Heading2()}           {/*call component here*/}
                <AddressDetails/>       {/*call component here*/}
            </div>
        ) 
        const root = ReactDOM.createRoot(document.getElementById("root"));
        root.render(jxsHeading);