import { createContext, useContext, useEffect, useState } from "react";
import { 
  obtenerProductos, 
  crearProducto as apiCrearProducto, 
  actualizarProducto as apiActualizarProducto, 
  eliminarProducto as apiEliminarProducto 
} from "../api/productosApi";

const ProductosContext = createContext();
export const useProductos = () => useContext(ProductosContext);

export function ProductosProvider({ children }) {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // Función para cargar los productos desde el backend
  const cargarProductos = async () => {
    try {
      setCargando(true);
      const data = await obtenerProductos();
      
      // Mapeamos los datos del backend
      const productosMapeados = data.map(p => ({
        ...p,
        codigo: p.idProducto, // Mapeamos el ID numérico a 'codigo'
        imagen: `/img/TC001.png`, // Imagen por defecto
        categoria: "General", // Categoría por defecto
        limite: Math.max(p.stock, 20) // Para la barra de progreso del admin
      }));
      
      setProductos(productosMapeados);
      setError(null);
    } catch (err) {
      console.error("Error al cargar productos:", err);
      setError("No se pudieron cargar los productos.");
    } finally {
      setCargando(false);
    }
  };

  // Cargar productos al iniciar la app
  useEffect(() => {
    cargarProductos();
  }, []);

  // CREAR PRODUCTO (Llama a la API real)
  const crearProducto = async (producto) => {
    try {
      await apiCrearProducto(producto);
      await cargarProductos(); // Recargar la lista
      return { ok: true };
    } catch (error) {
      return { ok: false, error: error.message };
    }
  };

  // EDITAR PRODUCTO (Llama a la API real)
  const editarProducto = async (idProducto, cambios) => {
    try {
      // El backend espera el objeto completo con el ID
      await apiActualizarProducto({ ...cambios, idProducto });
      await cargarProductos(); // Recargar la lista
      return { ok: true };
    } catch (error) {
      return { ok: false, error: error.message };
    }
  };

  // ELIMINAR PRODUCTO (Llama a la API real)
  const eliminarProducto = async (idProducto) => {
    try {
      await apiEliminarProducto(idProducto);
      await cargarProductos(); // Recargar la lista
      return { ok: true };
    } catch (error) {
      return { ok: false, error: error.message };
    }
  };

  // Descontar stock (solo para la vista local, el backend lo maneja con Pedidos)
  const descontarStock = (lineas) => {
    setProductos((prev) =>
      prev.map((p) => {
        const linea = lineas.find((l) => l.codigo === p.codigo);
        return linea ? { ...p, stock: Math.max(0, p.stock - linea.cantidad) } : p;
      })
    );
  };

  return (
    <ProductosContext.Provider
      value={{ 
        productos, 
        crearProducto, 
        editarProducto, 
        eliminarProducto, 
        descontarStock, 
        cargando, 
        error, 
        cargarProductos 
      }}
    >
      {children}
    </ProductosContext.Provider>
  );
}