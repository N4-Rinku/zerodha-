import React from 'react';
function Team() {
    return ( 
        <div className = "container">
            <div className = 'row'>
            <h1 className = "text-center fs-1 text-muted">People</h1>

            </div>
            <div className ='row'>
                
                <div className = 'col-6 p-5 '>
                    <img src  ='\media\images\nithin-kamath.jpg'style = {{borderRadius:"100%",width:"70%"}} />
                    <h5 className="mt-3 p-5">Nithin Kamath, CEO</h5>
                    
                </div>
                <div className ='col-6 p-2 mt-5'>
                    <p>Nithin bootstrapped and founded Zerodha in 2010 to overcome the <br/> hurdles he faced during his decade long stint as a trader. Today,<br/> Zerodha has changed the landscape of the Indian broking industry.</p>
                    <p>Connect on <a href ="" style = {{textDecoration:"none"}}>HomePage</a> / <a href  =" " style = {{textDecoration:"none"}}>TradingQnA</a> / <a href ="" style = {{textDecoration:"none"}}>Twitter</a></p>
                </div>
            </div>
            
        

        
        </div>
     );
}

export default Team;