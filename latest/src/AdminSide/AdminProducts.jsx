import { useEffect, useState } from "react";
import "./AdminProducts.css";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const PRODUCT_API = "/products";

function AdminProducts() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    image: "",
    description: "",
    stock: "",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  // ================= FETCH PRODUCTS =================
const fetchProducts = async () => {
  try {
    const res = await api.get(PRODUCT_API);
    setProducts(res.data.products || res.data);
  } catch (error) {
    console.error("Error fetching products:", error);
  }
};

  useEffect(() => {
    fetchProducts();
  }, []);

  // ================= HANDLE INPUT =================
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ================= ADD / UPDATE =================
  // const handleSubmit = async () => {
  //   try {
  //     if (!form.name || !form.category || !form.price) {
  //       alert("Please fill required fields");
  //       return;
  //     }

  //     if (isEditing) {
  //       await fetch(`${API}/${editId}`, {
  //         method: "PUT",
  //         headers: { "Content-Type": "application/json" },
  //         body: JSON.stringify({
  //           ...form,
  //           price: Number(form.price),
  //           stock: Number(form.stock),
  //         }),
  //       });
  //     } else {
  //       await fetch(API, {
  //         method: "POST",
  //         headers: { "Content-Type": "application/json" },
  //         body: JSON.stringify({
  //           name: form.name,
  //           category: form.category,
  //           price: Number(form.price),
  //           image: form.image,
  //           description: form.description,
  //           stock: Number(form.stock),
  //         }),
  //       });
  //     }

  //     resetForm();
  //     fetchProducts();
  //   } catch (error) {
  //     console.error("Error saving product:", error);
  //   }
  // };

  
const handleSubmit = async () => {
  try {
    if (!form.name || !form.category || !form.price) {
      alert("Please fill required fields");
      return;
    }

    if (isEditing) {
      await api.put(`${PRODUCT_API}/${editId}`, {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      });
    } else {
      await api.post(PRODUCT_API, {
        name: form.name,
        category: form.category,
        price: Number(form.price),
        image: form.image,
        description: form.description,
        stock: Number(form.stock),
      });
    }

    resetForm();
    fetchProducts();
  } catch (error) {
    console.error("Error saving product:", error);
  }
};

const handleDelete = async (_id) => {
  try {
    await api.delete(`${PRODUCT_API}/${_id}`);
    fetchProducts();
  } catch (error) {
    console.error("Error deleting product:", error);
  }
};

  // ================= RESET =================
  const resetForm = () => {
    setForm({
      name: "",
      category: "",
      price: "",
      image: "",
      description: "",
      stock: "",
    });

    setIsEditing(false);
    setEditId(null);
    setShowForm(false);
  };

  // ================= SEARCH FILTER =================
  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.category.toLowerCase().includes(search.toLowerCase()),
  );

  // ================= PAGINATION =================
  const productsPerPage = 5;

  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;

  const currentProducts = filteredProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct,
  );

  return (
    <div className="admin-products">
      <h2>Admin Products</h2>

      <div className="admin-header">
        <button onClick={() => setShowForm(!showForm)}>
          {showForm ? "Close Form" : "Add Product"}
        </button>
      </div>

      <div className="admin-search">
        <input
          type="text"
          placeholder="Search by name or category..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
        />
      </div>

      {/* ===== FORM ===== */}
      {showForm && (
        <div className="admin-form">
          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            type="text"
            name="category"
            placeholder="Category"
            value={form.category}
            onChange={handleChange}
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={form.price}
            onChange={handleChange}
          />

          <input
            type="text"
            name="image"
            placeholder="Image URL"
            value={form.image}
            onChange={handleChange}
          />

          <input
            type="text"
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
          />

          <input
            type="number"
            name="stock"
            placeholder="Stock Quantity"
            value={form.stock}
            onChange={handleChange}
          />

          <button onClick={handleSubmit}>
            {isEditing ? "Update Product" : "Add Product"}
          </button>

          {isEditing && <button onClick={resetForm}>Cancel</button>}
        </div>
      )}

      {/* ===== TABLE ===== */}
      <table className="product-table">
        <thead>
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredProducts.length === 0 ? (
            <tr>
              <td colSpan="6">No Products Found</td>
            </tr>
          ) : (
            currentProducts.map((product) => (
              <tr key={product._id}>
                <td>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-thumb"
                  />
                </td>

                <td>{product.name}</td>
                <td>{product.category}</td>
                <td>₹{product.price}</td>
                <td>{product.stock}</td>

                <td>
                  <button
                    onClick={() =>
                      navigate(`/admin/edit-product/${product._id}`)
                    }
                  >
                    Edit
                  </button>

                  <button onClick={() => handleDelete(product._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <div className="pagination">
        {/* Previous Button */}
        <button
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Previous
        </button>

        {/* Page Numbers */}
        {Array.from(
          { length: Math.ceil(filteredProducts.length / productsPerPage) },
          (_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={currentPage === i + 1 ? "active" : ""}
            >
              {i + 1}
            </button>
          ),
        )}

        {/* Next Button */}
        <button
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={
            currentPage === Math.ceil(filteredProducts.length / productsPerPage)
          }
        >
          Next
        </button>
      </div>
    </div>
  );
}
export default AdminProducts;
