

import React from "react";
import "./Header.css";

function Footer() {
  return (
    <footer
      className="footer text-white mt-5"
      style={{width:'100%' }}
    >
      <div className="container py-5">
        <div className="row">
          {/* About Section */}
          <div className="col-md-6 mb-4">
            <img
              style={{ width: "200px", borderRadius: "10px", marginBottom: "10px" }}
              src="https://lemcon-philippines.com/wp-content/uploads/2023/08/Inventory-Logo.png"
              alt="Inventory Logo"
            />
            <p className="text-light">
              Manage your products efficiently. Add, update, or delete products
              with ease and keep your inventory organized. Your inventory, your control.
            </p>
          </div>

          {/* Contact Section */}
          <div className="col-md-3 mb-4">
            <h6 className="mb-3 text-warning">Contact</h6>
            <p className="mb-1">Email: <a href="" className="text-white">support@inventoryapp.com</a></p>
            <p className="mb-0">Phone: <a href="" className="text-white">+91 9876543210</a></p>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="text-center mt-4 pt-3 border-top border-secondary">
          <small>&copy; {new Date().getFullYear()} Inventory App. All rights reserved.</small>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
