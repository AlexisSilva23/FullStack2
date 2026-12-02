import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CheckCircle, XCircle } from "react-bootstrap-icons";
import { obtenerPedido } from "../../data/pedidos";
import TablaPedido from "../../components/tabla-pedido/tablaPedido";
import Alerta from "../../components/alert/alert";
import estilos from "./resultadoPago.module.css";

function ResultadoPago() {
  const { numero } = useParams();
  const [mensaje, setMensaje] = useState(null);
  const pedido = obtenerPedido(numero);

  if (!pedido) {
    return (
      <main className={`container ${estilos.pagina}`}>
        <section className={estilos.noEncontrado}>
          <div className="alert alert-danger mb-4">No existe el pedido #{numero}.</div>
          <Link to="/productos" className="btn btn-outline-success">
            Ir a Productos
          </Link>
        </section>
      </main>
    );
  }

  const exito = pedido.estado === "pagado";
  const { cliente, direccion } = pedido;

  return (
    <main className={`container ${estilos.pagina}`}>
      <section className={estilos.tarjeta}>
        <header className={estilos.encabezado}>
          <p className={estilos.kicker}>
            {exito ? "Comprobante de compra" : "Estado del pago"}
          </p>
          <div className={exito ? estilos.iconoExito : estilos.iconoError}>
            {exito ? <CheckCircle size={38} /> : <XCircle size={38} />}
          </div>
          <h1 className={exito ? estilos.tituloExito : estilos.tituloError}>
            {exito
              ? `Se ha realizado la compra. Nro #${pedido.numero}`
              : `No se pudo realizar el pago. Nro #${pedido.numero}`}
          </h1>
        </header>

        <Alerta mensaje={mensaje} tipo="success" onCerrar={() => setMensaje(null)} />

        {!exito && (
          <div className="text-center my-4">
            <Link to="/checkout" className="btn btn-chocolate btn-lg">
              Volver a realizar el pago
            </Link>
          </div>
        )}

        <div className={estilos.gridDatos}>
          <div className={estilos.bloqueDato}>
            <h2 className={estilos.seccion}>Cliente</h2>
            <p className={estilos.dato}>
              <strong>{cliente.nombre} {cliente.apellidos}</strong>
              <br />
              {cliente.correo}
            </p>
          </div>

          <div className={estilos.bloqueDato}>
            <h2 className={estilos.seccion}>Dirección de entrega</h2>
            <p className={estilos.dato}>
              {direccion.calle}
              {direccion.depto && `, Depto ${direccion.depto}`}
              <br />
              {direccion.comuna}, {direccion.region}
              {direccion.indicaciones && (
                <>
                  <br />
                  <span className={estilos.indicaciones}>
                    Indicaciones: {direccion.indicaciones}
                  </span>
                </>
              )}
            </p>
          </div>
        </div>

        <div className={estilos.bloqueTabla}>
          <TablaPedido
            lineas={pedido.lineas}
            total={pedido.total}
            etiquetaTotal={exito ? "Total pagado" : "Total a pagar"}
          />
        </div>

        {exito && (
          <div className={estilos.acciones}>
            <button
              type="button"
              className={`btn ${estilos.botonSecundario}`}
              onClick={() => window.print()}
            >
              Imprimir boleta en PDF
            </button>
            <button
              type="button"
              className="btn btn-outline-success"
              onClick={() => setMensaje(`Boleta enviada a ${cliente.correo}`)}
            >
              Enviar boleta por email
            </button>
            <Link to="/productos" className="btn btn-chocolate">
              Seguir comprando
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}

export default ResultadoPago;