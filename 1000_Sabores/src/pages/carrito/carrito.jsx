import { useState } from "react";
import { Link } from "react-router-dom";
import { Cart3, CartX, ArrowLeft, ListUl, Receipt, Trash, CreditCard, X } from "react-bootstrap-icons";
import { useProductos } from "../../context/productosContext";
import Alerta from "../../components/alert/alert";
import { useCart } from "../../context/cartContext";
import estilos from "./carrito.module.css";

function Carrito() {
  const { productos = [] } = useProductos();
  const { items = [], updateQty, removeItem, clearCart, totalItems = 0, totalPrecio = 0 } = useCart();
  const [mensaje, setMensaje] = useState(null);

  const lineas = items
    .map((item) => {
      const productoEncontrado = productos.find((p) => p.codigo === item.codigo);
      return productoEncontrado
        ? { ...productoEncontrado, cantidad: item.cantidad }
        : null;
    })
    .filter(Boolean);

  const cambiarCantidad = (codigo, nuevaCantidad) => {
    const r = updateQty(codigo, nuevaCantidad);
    if (!r.ok) setMensaje({ texto: r.error, tipo: "danger" });
  };

  const vaciar = () => {
    if (window.confirm("¿Estás seguro de que quieres vaciar el carrito?")) {
      clearCart();
      setMensaje({ texto: "Carrito vaciado correctamente", tipo: "info" });
    }
  };

  return (
    <main className={`container ${estilos.pagina}`}>
      <header className={estilos.encabezado}>
        <p className={estilos.kicker}>Tu selección</p>
        <h1 className={estilos.titulo}>
          <Cart3 className={estilos.iconoTitulo} /> Carrito de Compras
        </h1>
      </header>

      <Alerta mensaje={mensaje?.texto} tipo={mensaje?.tipo} onCerrar={() => setMensaje(null)} />

      {lineas.length === 0 ? (
        <section className={estilos.vacio}>
          <CartX size={52} className={estilos.iconoVacio} />
          <h3 className={estilos.tituloVacio}>Tu carrito está vacío</h3>
          <p className={estilos.textoVacio}>
            ¡Explora nuestros productos y añade tus favoritos!
          </p>
          <Link to="/productos" className="btn btn-chocolate">
            <ArrowLeft className="me-2" /> Ver Productos
          </Link>
        </section>
      ) : (
        <div className="row g-4 align-items-start">
          <div className="col-lg-8">
            <section className={estilos.panel}>
              <h5 className={estilos.subtituloPanel}>
                <ListUl className="me-2" /> Productos seleccionados
              </h5>

              <div className={estilos.lista}>
                {lineas.map((p) => (
                  <div key={p.codigo} className={`row align-items-center g-3 ${estilos.fila}`}>
                    <div className="col-3 col-md-2">
                      <div className={estilos.marcoImg}>
                        <img src={p.imagen} alt={p.nombre} className={estilos.imagen} />
                      </div>
                    </div>

                    <div className="col-9 col-md-4">
                      <h6 className={estilos.nombreProducto}>{p.nombre}</h6>
                      <small className={estilos.categoria}>{p.categoria}</small>
                    </div>

                    <div className={`col-4 col-md-2 text-md-center ${estilos.precioUnitario}`}>
                      ${(p.precio || 0).toLocaleString("es-CL")}
                    </div>

                    <div className="col-4 col-md-2 d-flex justify-content-center">
                      <div className={estilos.controlCantidad}>
                        <button
                          type="button"
                          className={estilos.btnCantidad}
                          onClick={() => cambiarCantidad(p.codigo, p.cantidad - 1)}
                          aria-label="Disminuir cantidad"
                        >
                          −
                        </button>
                        <span className={estilos.valorCantidad}>{p.cantidad}</span>
                        <button
                          type="button"
                          className={estilos.btnCantidad}
                          onClick={() => cambiarCantidad(p.codigo, p.cantidad + 1)}
                          aria-label="Aumentar cantidad"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="col-4 col-md-2 d-flex align-items-center justify-content-end gap-2">
                      <span className={estilos.subtotal}>
                        ${((p.precio || 0) * p.cantidad).toLocaleString("es-CL")}
                      </span>
                      <button
                        type="button"
                        className={estilos.btnEliminar}
                        onClick={() => removeItem(p.codigo)}
                        aria-label={`Eliminar ${p.nombre}`}
                      >
                        <X size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="col-lg-4">
            <aside className={estilos.resumen}>
              <h5 className={estilos.subtituloPanel}>
                <Receipt className="me-2" /> Resumen de Compra
              </h5>

              <div className={estilos.lineaResumen}>
                <span>Productos ({totalItems})</span>
                <span>${(totalPrecio || 0).toLocaleString("es-CL")}</span>
              </div>

              <div className={estilos.lineaResumen}>
                <span>Envío</span>
                <span className={estilos.envioGratis}>Gratis</span>
              </div>

              <hr className={estilos.divisor} />

              <div className={estilos.lineaTotal}>
                <span>Total</span>
                <strong>${(totalPrecio || 0).toLocaleString("es-CL")}</strong>
              </div>

              <div className={estilos.accionesResumen}>
                <Link to="/checkout" className={`btn btn-chocolate ${estilos.botonFull}`}>
                  <CreditCard className="me-2" /> Finalizar compra
                </Link>
                <button
                  type="button"
                  className={`btn ${estilos.botonVaciar}`}
                  onClick={vaciar}
                >
                  <Trash className="me-2" /> Vaciar Carrito
                </button>
              </div>
            </aside>
          </div>
        </div>
      )}
    </main>
  );
}

export default Carrito;