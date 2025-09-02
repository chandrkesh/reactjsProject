 const containerDiv = React.createElement('div',{id:"container"},[
            React.createElement('div',{id:"container1"},[
                    React.createElement('h1',{},"Heading 1"), 
                    React.createElement('h2',{},"Heading2")   
            ]),
            React.createElement('div',{id:"container2"},[
                React.createElement('h1',{},"Heading 1 from container 2"),
                React.createElement('h2',{},"Heading 2 from container 2")
            ])

        ]);
        const root = ReactDOM.createRoot(document.getElementById("root"));
        root.render(containerDiv);