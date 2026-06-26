// // import { useParams, useNavigate } from "react-router-dom";
// // import { useEffect, useState, useContext } from "react";
// // import { CartContext } from "../context/CartContext";
// // import "./ProductDetails.css";

// // function ProductDetails() {
// //   const { id } = useParams();
// //   const navigate = useNavigate();

// //   const [product, setProduct] = useState(null);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");

// //   const { addToCart } = useContext(CartContext);

// //   useEffect(() => {
// //     setLoading(true);
// //     fetch(`http://localhost:3001/products/${id}`)
// //       .then(res => {
// //         if (!res.ok) throw new Error("Product not found");
// //         return res.json();
// //       })
// //       .then(data => {
// //         setProduct(data);
// //         setError("");
// //       })
// //       .catch(() => {
// //         setError("Failed to load product");
// //       })
// //       .finally(() => setLoading(false));
// //   }, [id]);

// //   const handleAddToCart = () => {
// //     addToCart(product);
// //     alert("Added to cart 🛒");
// //   };

// //   // ✅ BUY NOW FUNCTION
// //   const handleBuyNow = () => {
// //     addToCart(product);
// //     navigate("/checkout");   // change if your checkout path is different
// //   };

// //   if (loading) return <h2 className="pd-status">Loading product...</h2>;
// //   if (error) return <h2 className="pd-error">{error}</h2>;
// //   if (!product) return <h2 className="pd-status">Product not found</h2>;

// //   return (
// //     <div className="product-details">
// //       <div className="pd-image">
// //         <img src={product.image} alt={product.name} />
// //       </div>

// //       <div className="pd-info">
// //         <h2>{product.name}</h2>
// //         <h3 className="pd-price">₹ {product.price}</h3>
// //         <p className="pd-description">
// //           {product.description || "No description available."}
// //         </p>

// //         <div className="pd-buttons">
// //           <button className="btn-cart" onClick={handleAddToCart}>
// //             Add to Cart 🛒
// //           </button>

// //           {/* ✅ BUY NOW BUTTON */}
// //           <button className="btn-buy" onClick={handleBuyNow}>
// //             Buy Now ⚡
// //           </button>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // export default ProductDetails;


// import { useParams, useNavigate } from "react-router-dom";
// import { useEffect, useState, useContext } from "react";
// import { CartContext } from "../context/CartContext";
// import axios from "../api/axios";
// import "./ProductDetails.css";

// function ProductDetails() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [product, setProduct] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const { addToCart } = useContext(CartContext);

//   useEffect(() => {
//     setLoading(true);

//     axios
//       .get(`http://localhost:3001/products/${id}`)
//       .then((res) => {
//         setProduct(res.data);
//         setError("");
//       })
//       .catch(() => {
//         setError("Failed to load product");
//       })
//       .finally(() => setLoading(false));

//   }, [id]);

//   const handleAddToCart = () => {
//     addToCart(product);
//     alert("Added to cart 🛒");
//   };

//   // ✅ BUY NOW FUNCTION
//   const handleBuyNow = () => {
//     addToCart(product);
//     navigate("/checkout");
//   };

//   if (loading) return <h2 className="pd-status">Loading product...</h2>;
//   if (error) return <h2 className="pd-error">{error}</h2>;
//   if (!product) return <h2 className="pd-status">Product not found</h2>;

//   return (
//     <div className="product-details">
//       <div className="pd-image">
//         <img src={product.image} alt={product.name} />
//       </div>

//       <div className="pd-info">
//         <h2>{product.name}</h2>
//         <h3 className="pd-price">₹ {product.price}</h3>
//         <p className="pd-description">
//           {product.description || "No description available."}
//         </p>

//         <div className="pd-buttons">
//           <button className="btn-cart" onClick={handleAddToCart}>
//             Add to Cart 🛒
//           </button>

//           <button className="btn-buy" onClick={handleBuyNow}>
//             Buy Now ⚡
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ProductDetails;

import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import axios from "../api/axios";
import "./ProductDetails.css";
import { toast } from "react-toastify";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);

        const res = await axios.get(`/products/${id}`);

        setProduct(res.data);
        setError("");
      } catch (err) {
        console.log(err);
        
         setError(
          err.response?.data?.message || "Failed to load product"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // const handleAddToCart = () => {
  //   if (!product) return;
  //   addToCart(product);
  //      toast.success("Added to cart 🛒");
  // };

  const handleAddToCart = async (product) => {
  const result = await addToCart(product);

  if (result?.success) {
    toast.success(result.message);
  } else {
    toast.info(result?.message || "Something went wrong");
  }
};

  const handleBuyNow = () => {
     if (!product) return;
    addToCart(product);
    toast.success("Redirecting to checkout ⚡");
    navigate("/checkout");
  };

  if (loading) return <h2 className="pd-status">Loading product...</h2>;
  if (error) return <h2 className="pd-error">{error}</h2>;
  if (!product) return <h2 className="pd-status">Product not found</h2>;

  return (
    <div className="product-details">

      <div className="pd-image">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="pd-info">
        <h2>{product.name}</h2>
        <h3 className="pd-price">₹ {product.price}</h3>

        <p className="pd-description">
          {product.description || "No description available."}
        </p>

        <div className="pd-buttons">
          <button className="btn-cart" onClick={handleAddToCart}>
            Add to Cart 🛒
          </button>

          <button className="btn-buy" onClick={handleBuyNow}>
            Buy Now ⚡
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
