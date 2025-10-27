import React from 'react';

function Pricing() {
    return ( <div className='container'>
        <div className= 'row'>
            <div className = 'col-4'>
                <h1>Unbeatable pricing</h1>
                <p>
                We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.
                </p>
                <a href = '' style ={{textDecoration:"none"}}>See pricing</a>
            </div>
            <div className ='col-2'></div>
            <div className='col-6'>
                <div className = 'row '>
                    <div className = 'col p-4 border'>
                        <h1 className ='mb-4 text-center'>₹0</h1>
                        <p className = 'text-center'>Free equity delivery and<br/>direct mutual funds</p>
                    </div>
                    <div className = 'col p-4 border'>
                        <h1 className ='mb-4 text-center'>₹20</h1>
                        <p className='text-center'>Intraday and F&O</p>
                    </div>
                </div>
            </div>
        </div>
    </div> );
}

export default Pricing;