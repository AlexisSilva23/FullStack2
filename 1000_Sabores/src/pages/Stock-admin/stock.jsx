import { useState } from "react";
import { useProductos } from "../../context/productosContext";
import estilos from "./stock.module.css";

function nivelDe(porcentaje) {
  if (porcentaje === 0) return "agotado";
  if (porcentaje <= 25) return "bajo";
  if (porcentaje <= 60) return "medio";
  return "alto";
}

function Stock() {
  const { productos, crearProducto, editarProducto, eliminarProducto } = useProductos();
  const [busqueda, setBusqueda] = useState("");
  
  // Estados del formulario
  const [idProducto, setIdProducto] = useState(null);
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [stock, setStock] = useState("");
  const [mensaje, setMensaje] = useState(null);

  const totalStock = productos.reduce((suma, p) => suma + p.stock, 0);
  const totalLimite = productos.reduce((suma, p) => suma + (p.limite || 20), 0);
  const visibles = productos.filter((p) => p.nombre.toLowerCase().includes(busqueda.toLowerCase()));

  const limpiarFormulario = () => {
    setIdProducto(null);
    setNombre(""); setPrecio(""); setDescripcion(""); setStock("");
  };

  const handleGuardar = async (e) => {
    e.preventDefault();
    if (!nombre || !precio || !stock) {
      setMensaje("Nombre, precio y stock son obligatorios");
      return;
    }

    const productoData = { nombre, precio: Number(precio), descripcion, stock: Number(stock) };

    try {
      if (idProducto) {
        await editarProducto(idProducto, productoData);
        setMensaje("Producto actualizado con éxito");
      } else {
        await crearProducto(productoData);
        setMensaje("Producto creado con éxito");
      }
      limpiarFormulario();
    } catch (error) {
      setMensaje("Error: " + error.message);
    }
  };

  const handleEditar = (p) => {
    setIdProducto(p.idProducto);
    setNombre(p.nombre);
    setPrecio(p.precio);
    setDescripcion(p.descripcion);
    setStock(p.stock);
    setMensaje(null);
  };

  const handleEliminar = async (id) => {
    if (!window.confirm("¿Estás seguro de eliminar este producto?")) return;
    try {
      await eliminarProducto(id);
      setMensaje("Producto eliminado");
    } catch (error) {
      setMensaje("Error al eliminar: " + error.message);
    }
  };

  return (
    <div className="flex-fill p-4">
      <h1 className="h3 mb-4">🧁 Gestión de Inventario</h1>

      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h5 className="card-title">{idProducto ? "Editar Producto" : "Agregar Nuevo Producto"}</h5>
          {mensaje && <div className="alert alert-info">{mensaje}</div>}
          <form onSubmit={handleGuardar} className="row g-3">
            <div className="col-md-4">
              <label className="form-label">Nombre</label>
              <input type="text" className="form-control" value={nombre} onChange={(e) => setNombre(e.target.value)} required />
            </div>
            <div className="col-md-2">
              <label className="form-label">Precio</label>
              <input type="number" className="form-control" value={precio} onChange={(e) => setPrecio(e.target.value)} required />
            </div>
            <div className="col-md-2">
              <label className="form-label">Stock</label>
              <input type="number" className="form-control" value={stock} onChange={(e) => setStock(e.target.value)} required />
            </div>
            <div className="col-md-4">
              <label className="form-label">Descripción</label>
              <input type="text" className="form-control" value={descripcion} onChange={(e) => setDescripcion(e.target.value)} />
            </div>
            <div className="col-12 mt-3 d-flex gap-2">
              <button type="submit" className={`btn ${idProducto ? "btn-warning" : "btn-success"} flex-grow-1`}>
                {idProducto ? "Actualizar Producto" : "Guardar Producto"}
              </button>
              {idProducto && (
                <button type="button" className="btn btn-secondary" onClick={limpiarFormulario}>
                  Cancelar
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      <input
        type="text"
        className="form-control mb-4"
        placeholder="Buscar un producto..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      <div className="row g-3">
        {visibles.map((p) => {
          const porcentaje = Math.min(100, (p.stock / (p.limite || 20)) * 100);
          return (
            <div className="col-sm-6 col-lg-4 col-xl-3" key={p.idProducto || p.codigo}>
              <div className={estilos.tarjeta}>
                <img src={p.imagen || "/img/default.jpg"} alt={p.nombre} className={estilos.imagen} />
                <div className={estilos.nombre}>{p.nombre}</div>
                <div className={estilos.cantidad}>${p.precio} | Stock: {p.stock}</div>
                
                <div className="d-flex gap-2 mt-3 w-100">
                  <button className="btn btn-sm btn-warning flex-grow-1" onClick={() => handleEditar(p)}>
                    Editar
                  </button>
                  <button className="btn btn-sm btn-danger flex-grow-1" onClick={() => handleEliminar(p.idProducto)}>
                    Eliminar
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
export default Stock;