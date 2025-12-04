import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = () => {
    return (
        <div class="Navbar">
            <h1>SADIQ STATIONARY</h1>
            <ul class="navbarlist">
               <Link to="/">Home</Link>
                 <Link to="/contact">Contactus</Link>
                   <Link to="/about">About us</Link>
                     <Link to="/">Products</Link>
            </ul>
        </div>
    )
}

export default Navbar