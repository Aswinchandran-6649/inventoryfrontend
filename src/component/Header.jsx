import React from 'react'
import { Link } from "react-router-dom";
import './Header.css'

function Header() {
  return (
 <nav className="navbar navbar-expand-lg navbar-dark">
      <div className="container">
        {/* Logo / Brand */}
        <Link className="navbar-brand d-flex align-items-center" to="/">
         <img style={{width:'100px',borderRadius:'15px'}} src="https://lemcon-philippines.com/wp-content/uploads/2023/08/Inventory-Logo.png" alt="" />
         <h3 className='ms-3 text-info'>Inventory</h3>
        </Link>

        {/* Toggle button for mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                <i className="fa-solid fa-house"></i>Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/add">
                <i className="fa-solid fa-plus"></i>Add Product
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Header