import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/layout";
import Inicio from "./pages/inicio/inicio";
import Carrito from "./pages/carrito/carrito";
import Nosotros from "./pages/nosotros/nosotros";
import Productos from "./pages/productos/productos";
import Blog from "./pages/blogs/blog";
import DetalleProducto from "./pages/detalle-producto/detalleProducto";
import InicioSesion from "./pages/inicio-sesion/inicioSesion";
import RegistroUsuario from "./pages/registro-usuario/registroUsuario";
import HomeAdmin from "./pages/home-admin/homeAdmin";
import Contacto from "./pages/contacto/contacto";
import Checkout from "./pages/checkout/checkout";
import ResultadoPago from "./pages/pedido/resultadoPago";

// IMPORTAMOS EL GUARDIA DE SEGURIDAD
import RutaProtegida from "./components/ruta-protegida/RutaProtegida";

export const routes = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      // Rutas Públicas
      { path: "/", element: <Inicio /> },
      { path: "/productos", element: <Productos /> },
      { path: "/detalle-producto/:codigo", element: <DetalleProducto /> },
      { path: "/nosotros", element: <Nosotros /> },
      { path: "/blogs", element: <Blog /> },
      { path: "/contacto", element: <Contacto /> },
      
      // Rutas Protegidas (Requieren estar logueado)
      { 
        path: "/carrito", 
        element: (
          <RutaProtegida>
            <Carrito />
          </RutaProtegida>
        ) 
      },
      { 
        path: "/checkout", 
        element: (
          <RutaProtegida>
            <Checkout />
          </RutaProtegida>
        ) 
      },
      { 
        path: "/pedido/:numero", 
        element: (
          <RutaProtegida>
            <ResultadoPago />
          </RutaProtegida>
        ) 
      },

      // RUTA PROTEGIDA POR ROL (Solo ADMIN)
      { 
        path: "/home-admin", 
        element: (
          <RutaProtegida rolesPermitidos={["ROLE_ADMIN"]}>
            <HomeAdmin />
          </RutaProtegida>
        ) 
      },
    ],
  },
  // Rutas de autenticación (sin Layout de Navbar/Footer)
  { path: "/inicio-sesion", element: <InicioSesion /> },
  { path: "/registro-usuario", element: <RegistroUsuario /> }
]);