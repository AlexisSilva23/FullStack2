import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useProductos } from "../../context/productosContext";
import { useCart } from "../../context/cartContext";
import { ArrowLeft, Cart3, CartPlus } from "react-bootstrap-icons";
import Alerta from "../../components/alert/alert";

function DetalleProducto() {
    const { productos } = useProductos();
    const { codigo } = useParams();
    const { addItem } = useCart();
    const [cantidad, setCantidad] = useState(1);
    const [mensaje, setMensaje] = useState(null);
    const producto = productos.find((p) => p.codigo === codigo);

    if (!producto) {
        return (
            <main className="container my-5">
                <div
                    className="card mx-auto text-center p-4 p-md-5"
                    style={{ maxWidth: "32rem", backgroundColor: "var(--color-superficie)" }}
                    role="alert"
                >
                    <h4 className="text-chocolate">Producto no encontrado</h4>
                    <p className="mb-4">El producto con el código {codigo} no existe.</p>
                    <div>
                        <Link to="/productos" className="btn btn-outline-success">
                            <ArrowLeft className="me-2" />
                            Volver a Productos
                        </Link>
                    </div>
                </div>
            </main>
        );
    }

    const agotado = producto.stock === 0;

    const agregar = () => {
        const resultado = addItem(producto.codigo, cantidad);
        if (resultado.ok) {
            setMensaje({
                texto: `${cantidad} x "${producto.nombre}" añadido al carrito`,
                tipo: "success",
            });
        } else {
            setMensaje({ texto: resultado.error, tipo: "danger" });
        }
    };

    const cambiarCantidad = (e) => {
        const valor = parseInt(e.target.value, 10);
        if (valor >= 1 && valor <= producto.stock) {
            setCantidad(valor);
        }
    };

    return (
        <main className="container my-5">
            <div className="card p-4 p-lg-5">
                <div className="row g-4 g-lg-5 align-items-center">
                    <div className="col-md-6">
                        <div
                            className="overflow-hidden rounded-4"
                            style={{
                                aspectRatio: "4 / 3",
                                backgroundColor: "var(--color-superficie)",
                                border: "1px solid rgba(201, 168, 106, 0.45)",
                            }}
                        >
                            <img
                                src={producto.imagen}
                                alt={producto.nombre}
                                className="w-100 h-100"
                                style={{ objectFit: "cover" }}
                            />
                        </div>
                    </div>

                    <div className="col-md-6">
                        {producto.categoria && (
                            <span
                                className="d-inline-block text-uppercase fw-bold px-3 py-1 mb-3 rounded-pill"
                                style={{
                                    fontSize: "0.78rem",
                                    letterSpacing: "0.08em",
                                    color: "var(--color-chocolate)",
                                    backgroundColor: "var(--color-superficie)",
                                    border: "1px solid rgba(201, 168, 106, 0.5)",
                                }}
                            >
                                {producto.categoria}
                            </span>
                        )}

                        <h1 className="mb-2 text-marron-oscuro">{producto.nombre}</h1>

                        <div className="my-3">
                            <span
                                className="display-6 fw-bold text-chocolate"
                                style={{ fontFamily: "var(--fuente-titulo)" }}
                            >
                                ${producto.precio.toLocaleString("es-CL")}
                            </span>
                        </div>

                        <div
                            className="p-3 p-md-4 mb-4 rounded-end-4"
                            style={{
                                backgroundColor: "var(--color-superficie)",
                                borderLeft: "3px solid var(--color-acento)",
                            }}
                        >
                            <h5 className="text-chocolate fs-6 mb-1">Descripcion</h5>
                            <p className="mb-0 text-secondary">{producto.descripcion}</p>
                        </div>

                        <div className="mb-4 d-flex align-items-center gap-3">
                            <span className="fw-bold">Stock disponible:</span>
                            <span
                                className="badge px-3 py-2"
                                style={
                                    agotado
                                        ? {
                                            backgroundColor: "#FDF0F2",
                                            color: "#8C2338",
                                            border: "1px solid rgba(140, 35, 56, 0.25)",
                                        }
                                        : {
                                            backgroundColor: "#EEF7F1",
                                            color: "#1F5E38",
                                            border: "1px solid rgba(31, 94, 56, 0.25)",
                                        }
                                }
                            >
                                {agotado ? "Agotado" : `${producto.stock} unidades`}
                            </span>
                        </div>

                        <div className="d-flex flex-column flex-sm-row gap-3 align-items-stretch align-items-sm-center">
                            <input
                                type="number"
                                aria-label="Cantidad"
                                className="form-control text-center fw-bold rounded-pill"
                                style={{ width: "120px", height: "48px" }}
                                value={cantidad}
                                min="1"
                                max={producto.stock}
                                disabled={agotado}
                                onChange={cambiarCantidad}
                            />
                            <button
                                type="button"
                                className="btn btn-chocolate btn-lg flex-grow-1 d-inline-flex align-items-center justify-content-center"
                                style={{ height: "48px" }}
                                disabled={agotado}
                                onClick={agregar}
                            >
                                <CartPlus className="me-2" />
                                {agotado ? "Agotado" : "Añadir al Carrito"}
                            </button>
                        </div>

                        <div className="mt-3">
                            <Alerta
                                mensaje={mensaje?.texto}
                                tipo={mensaje?.tipo}
                                onCerrar={() => setMensaje(null)}
                            />
                        </div>

                        <hr className="my-4" style={{ borderColor: "rgba(201, 168, 106, 0.5)" }} />

                        <div className="d-flex flex-wrap gap-3">
                            <Link to="/productos" className="btn btn-outline-success">
                                <ArrowLeft className="me-2" />
                                Volver a Productos
                            </Link>
                            <Link to="/carrito" className="btn btn-outline-success">
                                <Cart3 className="me-2" />
                                Ver Carrito
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}

export default DetalleProducto;