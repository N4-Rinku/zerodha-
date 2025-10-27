import React from 'react';
function Universe() {
    return ( 
        <div className ="container">
            <div className = "row text-center ">
                <h1>The Zerodha Universe</h1>
                <p className="mb-5">Extend your trading and investment experience even further with our partner platforms</p>
                
                    
                
                
       
        <div className = "col-4">
            <img src = "media\images\smallcase-logo.png"/>
            <p className = " text-center text-muted text-small"><a href= "" style = {{textDecoration:"none"}}>Thematic investment platform</a></p>
        </div>
        <div className = "col-4 ">
            <img src ="media\images\streak-logo.png" style = {{width:"30%"}}/>
            <p className = " text-center p-3 text-muted text-small"><a href= "" style = {{textDecoration:"none"}}>Algo & strategy platform</a></p>
        </div>
        <div className = "col-4">
            <img src = "media\images\sensibull-logo (1).svg"/>
            <p className = " text-center p-4 text-muted text-small"><a href= "" style = {{textDecoration:"none"}}>Options trading platform</a></p>
        </div>
        </div>
        <div className = "row text-center ">
               
                
                    
                
                
       
        <div className = "col-4 mt-3">
            <img src = "media\images\zerodhafundhouse.png" style={{width:"50%"}}/>
            <p className = " text-center p-3 text-muted text-small "><a href= "" style = {{textDecoration:"none"}}>Asset management</a></p>
        </div>
        <div className = "col-4 mt-3 ">
            <img src ="media\images\tijori.svg" style = {{width:"30%"}}/>
            <p className = " text-center p-4 text-muted text-small "><a href= "" style = {{textDecoration:"none"}}>Fundamental research platform</a></p>
        </div>
        <div className = "col-4 mt-3">
            <img src = "media\images\ditto-logo.png" style = {{width:"30%"}}/>
            <p className = " text-center p-4 text-muted text-small "><a href= "" style = {{textDecoration:"none"}}>Insurance</a></p>
        </div>
        </div>
        <div className = " row text-center ">
         <button  className = 'p-2 btn btn-primary fs-5 mb-5'style = {{width:"20%",margin:"0 auto"}}>Sign up now</button>
         </div>
        </div>
               
        
        
     );
}

export default Universe;