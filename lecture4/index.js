{
    /*
     <!-- <div id="container">
           <div id="container1">
              <h1>Heading 1 hello1</h1>
              <h2>Heading 2 hello2 from</h2>
           </div>
           <div id="container2">
               <h1>Heading3 hello from 3</h1>
               <h2>Heading4 hello from 4</h2>
           </div> 
        </div> -->
    
    */
}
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