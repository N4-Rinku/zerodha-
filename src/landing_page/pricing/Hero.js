import React from 'react';
function Hero() {
    return ( <h1>
        <div className = "container">
            <div className ="row text-center p-5  border-bottom mb-5 mt-5">
                <h1>Pricing</h1>
                <p className = "text-muted fs-5 mt-2">Free equity investments and flat ₹20 intraday and F&O trades</p>
                
            </div>
            <div className  ="row p-5 border-bottom mb-5 mt-5">
                <div className = "col-4 text-center text-muted">
                    <img src  ="media\images\pricing-eq.svg"></img>
                    <h3>Free equity delivery</h3>
                    <h6>All equity delivery investments (NSE, BSE),<br/> are absolutely free — ₹ 0 brokerage.</h6>
                </div>
                <div className  ="col-4 text-center text-muted">
                    <img src="media\images\other-trades.svg" ></img>
                    <h3>Intraday and F&O trades</h3>
                    <h6>Flat ₹ 20 or 0.03% (whichever is lower)<br/> per executed order on intraday trades<br/> across equity, currency, and commodity <br/>trades. Flat ₹20 on all option trades.</h6>
                </div>
                <div className = "col-4 text-center text-muted">
                <img src  ="media\images\pricing-eq.svg"></img>
                <h3>Free direct MF</h3> 
                <h6>All direct mutual fund investments are<br/> absolutely free — ₹ 0 commissions & DP <br/>charges.</h6>
                </div>
            </div>
        </div>
    </h1> );
}

export default Hero;