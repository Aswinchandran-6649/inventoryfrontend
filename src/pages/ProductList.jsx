import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts, deleteProduct } from "./server/Api";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState(""); // 🔍 search input state
  const [tempSearch, setTempSearch] = useState("");

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const res = await getProducts();
      setProducts(res.data);
    } catch (err) {
      console.error("Error loading products:", err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this product?")) {
      await deleteProduct(id);
      loadProducts();
    }
  };

  //  Filter products by search term
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  //  Calculate total value of all filtered products
  const totalValue = filteredProducts.reduce(
    (sum, p) => sum + p.price * p.stock,
    0
  );

  const handleSearch = () => {
    setSearch(tempSearch); // update main search
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 style={{ color: "gold",fontWeight:'bold' }}>Product List</h2>

        <Link to="/add" className="btn btn-warning">
          <i className="fa-solid fa-plus"></i> Add Product
        </Link>
      </div>

      {/*  Search bar */}
      <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap">
        {/* Search input + button */}
        <div className="input-group w-50 mb-2 mb-md-0">
          <input
            type="text"
            className="form-control"
            placeholder="Search products..."
            value={tempSearch}
            onChange={(e) => setTempSearch(e.target.value)}
          />
          <button
            className="btn btn-secondary"
            type="button"
            onClick={handleSearch}
          >
            <i className="fa-solid fa-magnifying-glass fs-4" style={{color:'black',fontWeight:'bold'}}></i>
          </button>
        </div>

        {/* Total inventory value */}
        <h5 className="text-white fw-bold mb-0">
          Total Amount :{" "}
          <span className="text-dark fw-bold">₹ {totalValue}/-</span>
        </h5>
      </div>
 
      {filteredProducts.length === 0 ? (
        <p className=" text-danger fw-bold">No products found !!!!</p>
      ) : (
        <div className="table-responsive">

<div className="table-responsive shadow rounded" style={{ maxHeight: "500px", overflowY: "auto" }}>
  <table
    className="table table-hover align-middle text-center mb-0"
    style={{
      backgroundColor: "#1e293b", // dark base
      color: "#f8fafc", // light text
    }}
  >
    <thead
      style={{
        backgroundColor: "#f5a623", // gold accent
        color: "#000", // dark text for contrast
        position: "sticky",
        top: 0,
        zIndex: 1,
      }}
    >
      <tr>
        <th>#</th>
        <th>Name</th>
        <th>Price (₹)</th>
        <th>Stock</th>
        <th>Total (₹)</th>
        <th>Action</th>
      </tr>
    </thead>
    <tbody>
      {filteredProducts.map((p, i) => (
        <tr
          key={p.id}
          style={{
            backgroundColor: p.stock < 5 ? "#7f1d1d" : "transparent",
            color: p.stock < 5 ? "#fff" : "#e2e8f0",
            transition: "all 0.3s ease",
          }}
        >
          <td>{i + 1}</td>
          <td>{p.name}</td>
          <td>₹{p.price}</td>
          <td>
            <span
              style={{
                display: "inline-block",
                width: "10px",
                height: "10px",
                borderRadius: "50%",
                backgroundColor: p.stock < 5 ? "red" : "limegreen",
                marginRight: "6px",
              }}
            ></span>
            {p.stock}
            {p.stock < 5 && (
              <span className="badge bg-danger ms-1">Low</span>
            )}
          </td>
          <td>₹{p.price * p.stock}</td>
          <td>
            <div className="d-flex gap-2 justify-content-center">
              <Link
                to={`/edit/${p.id}`}
                className="btn btn-success btn-sm rounded-pill"
              >
                <i className="fa-solid fa-pen-to-square"></i>
              </Link>
              <button
                onClick={() => handleDelete(p.id)}
                className="btn btn-danger btn-sm rounded-pill"
              >
                <i className="fa-solid fa-trash"></i>
              </button>
            </div>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

        </div>
      )}
    </div>
  );
}
