
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getProductById, updateProduct } from "./server/Api";

export default function EditProduct() {
  const { id } = useParams();
  const [form, setForm] = useState({
    name: "",
    price: "",
    stock: ""
  });
  const navigate = useNavigate();

  useEffect(() => {
    loadProduct();
  }, []);

  const loadProduct = async () => {
    const res = await getProductById(id);
    setForm(res.data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateProduct(id, form);
    navigate("/");
  };

  return (
    <div
      className="container-fluid min-vh-100 d-flex align-items-center"
      style={{ background: "linear-gradient(135deg, #141e30, #243b55)" }}
    >
      <div className="container">
        <h2 className="text-center text-warning fw-bold mb-5">
          Edit Product
        </h2>

        <div className="row align-items-center">
          {/* Form Section */}
          <div className="col-md-6 mb-4 mb-md-0">
            <div
              className="p-4 rounded shadow"
              style={{ backgroundColor: "#1e293b" }}
            >
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-bold text-warning">Product Name</label>
                  <input
                    className="form-control"
                    name="name"
                    placeholder="Product Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-bold text-warning">Price</label>
                  <input
                    className="form-control"
                    name="price"
                    type="number"
                    placeholder="Price"
                    value={form.price}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-bold text-warning">Stock</label>
                  <input
                    className="form-control"
                    name="stock"
                    type="number"
                    placeholder="Stock"
                    value={form.stock}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="d-flex gap-2 mt-3">
                  <button
                    type="submit"
                    className="btn btn-success fw-bold flex-fill"
                  >
                    Update
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary flex-fill"
                    onClick={() => navigate("/")}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Image Section */}
          <div className="col-md-6 text-center">
            <img
              src="https://vuniversity.in/wp-content/uploads/2023/10/Editing-a-document.png"
              alt="Inventory"
              className="img-fluid"
              style={{ maxHeight: "400px",borderRadius:'15px'}}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
