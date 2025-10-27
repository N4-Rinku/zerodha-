import React from 'react';
function Hero() {
    return (
        <section className = "container-fluid" id = "SupportHero">
            <div className = " p-5 mt-5 mb-5" id = "supportwrapper">
            <h4>Support Portal</h4>
            <a href = "" style = {{textDecoration:"none"}}>Track Ticket</a>
            </div>
            <div className= "row p-5 mt-5 mb-5" id="">
                <div className ="col-6  mt-5 mb-5">
                    <h4>Search for an answer or browse help topics to create a ticket</h4>
                    <input placeholder= "Eg. How do I activate F&O"/>
                    <br/>
                    <a href = ""style={{marginRight:"5px"}}>Track account opening </a>
                    <a href = "">Track segment activation </a>
                    <a href = "">Intraday margins   </a>
                    <a href = "">Kite user manual</a>
                </div>
                <div className = "col-6 p-5 mt-5 mb-5">
                    <h2 className = "">Featured</h2>
                    <ol>
                        <li> <a href=" ">Surveillance measure on scrips - August 2024</a></li>
                        <li> <a href="">Latest Intraday leverages and Square-off timings</a>
                        </li>
                    </ol>
                  

 
                 

                </div>
            </div>
        </section>
     );
}

export default Hero;