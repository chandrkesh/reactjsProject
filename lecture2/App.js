       import React from "react";
       import ReactDOM from "react-dom/client";
        const containerDiv = React.createElement('div',{id:"container"},[
            React.createElement('div',{id:"container1",key:"container1"},[
                    React.createElement('h1',{id:"h1",key:"h1"},"Heading 1"), 
                    React.createElement('h2',{id:"h2",key:"h2"},"Heading2")   
            ]),
            React.createElement('div',{id:"container2",key:"container2"},[
                React.createElement('h1',{id:"h3",key:"h3"},"Heading 1 from container 2"),
                React.createElement('h2',{id:"h4",key:"h4"},"Heading 2 from container 2")
            ])

        ]);
        const root = ReactDOM.createRoot(document.getElementById("root"));
        root.render(containerDiv);