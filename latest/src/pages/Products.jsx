

import { useEffect, useState, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import "./Products.css";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import { toast } from "react-toastify";
import api from "../api/axios";
import { isLoggedIn } from "../utils/auth";


const CATEGORIES = ["All", "Necklace", "Earrings", "Rings", "Bracelets"];

function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const { category } = useParams();

  const { cart, addToCart } = useContext(CartContext);
  const { wishlist, toggleWishlist } = useContext(WishlistContext);



  useEffect(() => {
    setPage(1);
  }, [search, selectedCategory, category]);


  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const activeCategory =
          selectedCategory !== "All" ? selectedCategory : category;

        const res = await api.get("/products", {
          params: {
            search,
            category: activeCategory,
            page,
            limit:9
          },
        });

        setProducts(res.data.products);
        setTotalPages(res.data.totalPages);

      } catch (err) {
        console.log("Fetch error:", err);
        toast.error("Failed to load products");
        
      }
    };

    fetchProducts();
  }, [search, category, selectedCategory,page]);

  
const isInWishlist = (id) =>
  wishlist.some((item) => {
    const productId =
      typeof item.productId === "object"
        ? item.productId._id
        : item.productId;

    return productId.toString() === id.toString();
  });

  const isInCart = (id) =>
    cart?.some((item) => item.productId === id);

  // ================= ADD TO CART =================
  const handleAddToCart = async (product) => {
     if (!isLoggedIn()) {
    toast.error("Please login to continue");
    return;
  }
    const result = await addToCart(product);



    if (result?.success) {
    toast.success(result.message);
  } else {
    toast.info(result?.message || "Something went wrong");
  }
};

  return (
    <div className="products-page">

      {/* SEARCH BAR */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search jewellery..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* CATEGORY FILTER BUTTONS */}
      <div className="category-filters">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`category-btn ${
              selectedCategory === cat ? "active" : ""
            }`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* PRODUCTS GRID */}
      <div className="products-grid">
        {products.map((p) => (
          <div className="product-card" key={p._id}>

            {/* WISHLIST ICON */}
            <div className="wishlist-icon-container">
              <i
                className={`${
                  isInWishlist(p._id)
                    ? "fa-solid"
                    : "fa-regular"
                } fa-heart`}
                style={{
                  color: isInWishlist(p._id)
                    ? "#b08968"
                    : "#c59d5f",
                  fontSize: "22px",
                  cursor: "pointer",
                }}
                onClick={() => toggleWishlist(p)}
              ></i>
            </div>

            {/* PRODUCT LINK */}
            <Link to={`/product/${p._id}`}>
              <img src={p.image} alt={p.name} />
              <h3>{p.name}</h3>
            </Link>

            <p className="price">₹ {p.price}</p>
            <p>{p.description}</p>

            {/* CART BUTTON */}
            <button
              onClick={() => handleAddToCart(p)}
              disabled={isInCart(p._id)}
            >
              {isInCart(p._id)
                ? "Added ✔"
                : "Add to Cart 🛒"}
            </button>
          </div>
        ))}
      </div>

      {/* EMPTY STATE */}
      {products.length === 0 && (
        <h2 style={{ textAlign: "center", marginTop: "20px" }}>
          No products found
        </h2>
      )}
<div className="pagination">

  <button
    disabled={page === 1}
    onClick={() => setPage(page - 1)}
  >
    Previous
  </button>

  <span>
    Page {page} of {totalPages}
  </span>

  <button
    disabled={page === totalPages}
    onClick={() => setPage(page + 1)}
  >
    Next
  </button>

</div>
      
    </div>
  );
}

export default Products;