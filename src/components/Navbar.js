import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useProducts } from '../context/ProductContext';

export default function Navbar(){
 const { user, logout } = useAuth();
 const { cart } = useProducts();
 return(
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
     <div className="container">
         <Link className="navbar-brand" to="/">Phone shop</Link>
         <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navMenu">
             <span className="navbar-toggler-icon" />
         </button>
         <div className="collapse navbar-collapse" id="navMenu">
            <ul className="navbar-nav ml-auto">
             <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
             <li className="nav-item"><Link className="nav-link" to="/products">Products</Link></li>
             {!user && <li className="nav-item"><Link className="nav-link" to="/login">Login</Link></li>}
             {!user && <li className="nav-item"><Link className="nav-link" to="/signup">Sign Up</Link></li>}
             {user && <li className="nav-item"><span className="nav-link">Hello, {user.firstName}</span></li>}
             {user && <li className="nav-item"><button className="btn btn-link nav-link" onClick={logout}>Logout</button></li>}
             <li className="nav-item"><Link className="nav-link" to="/cart">Cart <span className="badge badge-pill badge-light">{cart.length}</span></Link></li>
            </ul>
         </div>
     </div>
    </nav>
 )
}
