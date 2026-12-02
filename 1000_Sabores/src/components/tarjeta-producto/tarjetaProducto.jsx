import { Link } from "react-router-dom";
import estilos from "./tarjetaProducto.module.css";

function TarjetaProducto({ producto }) {
  return (
    <div className="col-md-3 mb-4">
      <div className={`card ${estilos.tarjeta}`}>
        <div className={estilos.contenedorImagen}>
          <img src={producto.imagen} className={estilos.imagen} alt={producto.nombre} />
        </div>
        <div className={`card-body ${estilos.cuerpo}`}>
          <h5 className={`card-title ${estilos.nombre}`}>{producto.nombre}</h5>
          <p className={estilos.precio}>${producto.precio.toLocaleString("es-CL")}</p>
          <Link
            to={`/detalle-producto/${producto.codigo}`}
            className="btn btn-outline-success mt-auto"
          >
            Ver producto
          </Link>
        </div>
      </div>
    </div>
  );
}

export default TarjetaProducto;
