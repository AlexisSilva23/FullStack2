import { createContext, useContext, useEffect, useState } from "react";
import { obtenerProductos } from "../api/productosApi";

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
      // Mapeamos los datos del backend para que coincidan con lo que espera tu frontend
      const productosMapeados = data.map(p => ({
    ...p,
    codigo: p.idProducto,
    imagen: `/img/TC001.png`, 
    categoria: "General" // <--- Agregamos esto para que no falle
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

  // Estas funciones ahora deberían llamar a tu API, pero las dejamos 
  // preparadas por si el admin las necesita en el Panel.
  const crearProducto = async (producto) => {
    // Aquí iría la llamada a la API para crear
    return { ok: false, error: "Función no implementada en backend aún" };
  };

  const editarProducto = (codigo, cambios) => {
    setProductos((prev) => prev.map((p) => (p.codigo === codigo ? { ...p, ...cambios } : p)));
  };

  const eliminarProducto = (codigo) => {
    setProductos((prev) => prev.filter((p) => p.codigo !== codigo));
  };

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
      value={{ productos, crearProducto, editarProducto, eliminarProducto, descontarStock, cargando, error, cargarProductos }}
    >
      {children}
    </ProductosContext.Provider>
  );
}