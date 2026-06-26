// import { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import "./adminOrderDetails.css";

// function AdminOrderDetails() {
//   const { id } = useParams();
//   const [order, setOrder] = useState(null);

//   const ORDER_API = `http://localhost:3001/orders/${id}`;

//   useEffect(() => {
//     fetchOrder();
//   }, []);

//   const fetchOrder = async () => {
//     const res = await fetch(ORDER_API);
//     const data = await res.json();
//     setOrder(data);
//   };

//   if (!order) return <p>Loading...</p>;

//   return (
//     <div className="order-details">
//       <h2>Order {order.id}</h2>
//       <p>{new Date(order.date).toLocaleString()}</p>

//       {/* Customer Info */}
//       <div className="customer-box">
//         <h3>Customer Information</h3>
//         <p>Name : {order.userName}</p>
//         <p>Email : {order.userEmail}</p>
//         <p>Phone : {order.customer.phone}</p>
//         <p>Payment Method : {order.paymentMethod}</p>
//         <p>Status : {order.status}</p>
//       </div>

//       {/* Order Summary */}
//       <div className="summary-box">
//         <h3>Order Summary</h3>

//         <h4>Total : ₹{order.total}</h4>
//       </div>

//       {/* Products */}
//       <div className="products-box">
//         <h3>Products</h3>

//         {order.items.map((item, index) => (
//           <div key={index} className="product-row">
//             <img src={item.image} alt={item.name} />

//             <div>
//               <h4>{item.name}</h4>
//               <p>Quantity : {item.qty}</p>
//               <p>Price : ₹{item.price}</p>
//               <p>Subtotal : ₹{item.price * item.qty}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default AdminOrderDetails;

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";
import "./adminOrderDetails.css";

function AdminOrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      const res = await api.get(`/orders/${id}`);
      setOrder(res.data);
    };

    fetchOrder();
  }, [id]);

  if (!order) return <p>Loading...</p>;

  return (
    <div className="order-details">
      <h2>Order {order._id}</h2>
      <p>{new Date(order.createdAt).toLocaleString()}</p>

      {/* Customer Info */}
      <div className="customer-box">
        <h3>Customer Information</h3>
        <p>Name : {order.userId?.name || order.address?.name}</p>
        <p>Email : {order.userId?.email}</p>
        <p>Phone : {order.address?.phone}</p>
        <p>Payment Method : {order.paymentMethod}</p>
        <p>Status : {order.status}</p>
      </div>

      {/* Order Summary */}
      <div className="summary-box">
        <h3>Order Summary</h3>

        <h4>Total : ₹{order.totalAmount}</h4>
      </div>

      {/* Products */}
      <div className="products-box">
        <h3>Products</h3>

        {order.products.map((item, index) => (
          <div key={index} className="product-row">
            <img src={item.image} alt={item.name} />

            <div>
              <h4>{item.name}</h4>
              <p>Quantity : {item.quantity}</p>
              <p>Price : ₹{item.price}</p>
              <p>Subtotal : ₹{item.price * item.quantity}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminOrderDetails;
