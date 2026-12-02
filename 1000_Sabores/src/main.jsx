import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { routes } from './routes.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';

// Contextos
import { AuthProvider } from './context/authContext.jsx';
import { ProductosProvider } from './context/productosContext.jsx';
import { CartProvider } from './context/cartContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* AuthProvider va primero para que los demás sepan quién es el usuario */}
    <AuthProvider>
      <ProductosProvider>
        <CartProvider>
          <RouterProvider router={routes} />
        </CartProvider>
      </ProductosProvider>
    </AuthProvider>
  </StrictMode>,
);