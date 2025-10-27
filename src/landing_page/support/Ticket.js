import React from 'react';
function Ticket() {
    return (  
        <div className  ="container">
            <div className = "row">
                <h1 className = "fs-2 mt-5 ">To create a ticket, select a relevant topic</h1>
                <div className = "col-4 p-5 mt-3">
                    <h4 className =  ""> 
                        <i class="fa-solid fa-circle-plus" aria-hidden="true"></i> Account
                         Opening</h4>
                    
                        <ul> <a href = "" style = {{textDecoration:"none"}}>Getting started</a></ul>
                       <ul>  <a href = ""style={{textDecoration:"none"}}>Online</a></ul>
                       <ul>  <a href = ""style={{textDecoration:"none"}}>Offline</a></ul>
                        <ul> <a href = ""style={{textDecoration:"none"}}>Charges</a></ul>
                        <ul> <a href = ""style={{textDecoration:"none"}}>Company, Partnership and HUF</a></ul>
                      <ul>   <a href = ""style={{textDecoration:"none"}}>Non Resident Indian (NRI)</a></ul>

                        
                    
                </div>
                <div className="col-5 p-5 mt-3">
                    <h4><i class="fa-solid fa-person-circle-plus"></i> Your Zerodha Account</h4>
                  <ul>  <a href=""style={{textDecoration:"none"}}>Login credentials</a></ul>
                  <ul>  <a href=""style={{textDecoration:"none"}}>our Profile</a></ul>
                  <ul>  <a href=""style={{textDecoration:"none"}}>ccount modification and segment addition</a></ul>
                  <ul>  <a href=""style={{textDecoration:"none"}}>MR & DP ID</a></ul>
                  <ul>  <a href=""style={{textDecoration:"none"}}>omination</a></ul>
                  <ul>  <a href=""style={{textDecoration:"none"}}>ransfer and conversion of shares</a></ul>
                </div>
                <div className ="col-3  mt-5">
                    <h4> Trading and Markets</h4>
                   <ul> <a href=""style ={{textDecoration:"none"}}> Trading FAQs</a></ul>
                   <ul> <a href=""style ={{textDecoration:"none"}}> Kite</a></ul>
                   <ul> <a href=""style ={{textDecoration:"none"}}> Margins</a></ul>
                   <ul> <a href=""style ={{textDecoration:"none"}}> Product and order types</a></ul>
                   <ul> <a href=""style ={{textDecoration:"none"}}> Corporate actions</a></ul>
                   <ul> <a href=""style ={{textDecoration:"none"}}> Kite features</a></ul>
                </div>
            </div>

        </div>
    );
}

export default Ticket;