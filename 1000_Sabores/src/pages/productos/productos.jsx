import { useState } from "react";
import { useProductos } from "../../context/productosContext";
import TarjetaProducto from "../../components/tarjeta-producto/tarjetaProducto";
import estilos from "./productos.module.css";

function Productos() {
  const { productos } = useProductos();

  const categorias = [...new Set(productos.map((p) => p.categoria))];

  const [categoria, setCategoria] = useState("Todas");
  const [precioMax, setPrecioMax] = useState("");

  const filtrados = productos.filter(
    (p) =>
      (categoria === "Todas" || p.categoria === categoria) &&
      (precioMax === "" || p.precio <= Number(precioMax))
  );

  const limpiarFiltros = () => {
    setCategoria("Todas");
    setPrecioMax("");
  };

  return (
    <main className={`container ${estilos.pagina}`}>
      <header className={estilos.encabezado}>
        <p className={estilos.kicker}>Alta repostería artesanal</p>
        <h1 className={estilos.titulo}>Productos</h1>
      </header>

      <nav className={estilos.categorias} aria-label="Filtrar por categoría">
        <button
          type="button"
          className={`${estilos.categoria} ${categoria === "Todas" ? estilos.activa : ""}`}
          onClick={() => setCategoria("Todas")}
        >
          <span className={estilos.iconoTodas} aria-hidden="true">✦</span>
          <span className={estilos.nombreCategoria}>Todas</span>
        </button>

        {categorias.map((cat) => {
          const imagen = productos.find((p) => p.categoria === cat)?.imagen;
          return (
            <button
              type="button"
              key={cat}
              className={`${estilos.categoria} ${categoria === cat ? estilos.activa : ""}`}
              onClick={() => setCategoria(cat)}
            >
              {imagen && (
                <img src={imagen} alt={cat} className={estilos.imagenCategoria} />
              )}
              <span className={estilos.nombreCategoria}>{cat}</span>
            </button>
          );
        })}
      </nav>

      <section className={estilos.barraFiltros}>
        <h2 className={estilos.subtitulo}>
          {categoria} <span className={estilos.contador}>({filtrados.length})</span>
        </h2>

        <label className={estilos.filtroPrecio}>
          <span className={estilos.etiquetaPrecio}>Precio máximo</span>
          <input
            type="number"
            className={`form-control ${estilos.inputPrecio}`}
            placeholder="Ej: 30000"
            min="0"
            value={precioMax}
            onChange={(e) => setPrecioMax(e.target.value)}
          />
        </label>
      </section>

      {filtrados.length === 0 ? (
        <section className={estilos.vacio}>
          <p className={estilos.textoVacio}>No hay productos con esos filtros.</p>
          <button
            type="button"
            className="btn btn-chocolate"
            onClick={limpiarFiltros}
          >
            Ver todos los productos
          </button>
        </section>
      ) : (
        <div className="row g-4">
          {filtrados.map((producto) => (
            <TarjetaProducto key={producto.codigo} producto={producto} />
          ))}
        </div>
      )}
    </main>
  );
}

export default Productos;