import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./EditProduct.css";
import api from "../api/axios";

const PRODUCT_API = "/products";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    image: "",
    description: "",
    stock: "",
  });

  // Fetch product by ID
  useEffect(() => {
  const fetchProduct = async () => {
    const res = await api.get(`${PRODUCT_API}/${id}`);
    setForm(res.data);
  };

  fetchProduct();
}, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

const handleUpdate = async () => {
  await api.put(`${PRODUCT_API}/${id}`, {
    ...form,
    price: Number(form.price),
    stock: Number(form.stock),
  });

  navigate("/admin/products");
};

  return (
    <div className="edit-product-page">
      <div className="edit-product-card">
        <h2>Edit Product</h2>

        <div className="edit-product-form">
          <div className="form-group">
            <label>Product Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Product Name"
            />
          </div>

          <div className="form-group">
            <label>Category</label>
            <input
              type="text"
              name="category"
              value={form.category}
              onChange={handleChange}
              placeholder="Category"
            />
          </div>

          <div className="form-group">
            <label>Price</label>
            <input
              type="number"
              name="price"
              value={form.price}
              onChange={handleChange}
              placeholder="Price"
            />
          </div>

          <div className="form-group">
            <label>Image URL</label>
            <input
              type="text"
              name="image"
              value={form.image}
              onChange={handleChange}
              placeholder="Image URL"
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Description"
            />
          </div>

          <div className="form-group">
            <label>Stock Quantity</label>
            <input
              type="number"
              name="stock"
              value={form.stock}
              onChange={handleChange}
              placeholder="Stock Quantity"
            />
          </div>

          <div className="button-group">
            <button className="update-btn" onClick={handleUpdate}>
              Update Product
            </button>

            <button
              className="cancel-btn"
              onClick={() => navigate("/admin/products")}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
export default EditProduct;
