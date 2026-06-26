import "@fortawesome/fontawesome-free/css/all.min.css";
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { CartProvider } from './context/CartContext.jsx'
import { WishlistProvider } from './context/WishlistContext.jsx'
import "@fortawesome/fontawesome-free/css/all.min.css";

createRoot(document.getElementById('root')).render(

    <BrowserRouter>
      <WishlistProvider>
        <CartProvider> 
          <App />
       </CartProvider>
      </WishlistProvider> 
    </BrowserRouter>
  
)
  

