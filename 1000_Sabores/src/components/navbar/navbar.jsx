import { Link, NavLink } from "react-router-dom";
import * as Icon from "react-bootstrap-icons";
import estilos from "./navbar.module.css";
import { useAuth } from "../../context/authContext";

function Navbar() {
  const link = ({ isActive }) => `nav-link ${estilos.enlace} ${isActive ? estilos.activo : ""}`;
  const { usuario, logout } = useAuth();

  return (
    <header>
      <nav className={`navbar navbar-expand-lg ${estilos.navbar}`}>
        <div className={`container-fluid ${estilos.contenedor}`}>
          <Link className={`navbar-brand py-0 ${estilos.logoContenedor}`} to="/">
            <img
              src="/img/logoModerno.png"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = "/img/logoModerno.jpg";
              }}
              alt="Mil Sabores"
              className={estilos.logo}
            />
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            {/* Navegación principal centrada */}
            <ul className={`navbar-nav mx-auto align-items-lg-center ${estilos.listaEnlaces}`}>
              <li className="nav-item">
                <NavLink end className={link} to="/">Inicio</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className={link} to="/productos">Productos</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className={link} to="/contacto">Contacto</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className={link} to="/carrito">Carrito</NavLink>
              </li>

              {usuario && usuario.rol === "ROLE_ADMIN" && (
                <li className="nav-item">
                  <NavLink className={link} to="/home-admin">
                    Panel Admin
                  </NavLink>
                </li>
              )}
            </ul>

            {/* Cápsula unificada de sesión/registro y redes a la derecha */}
            <div className={estilos.zonaDerecha}>
              {usuario ? (
                <div className={estilos.grupoAuth}>
                  <span className={estilos.saludoUsuario}>
                    Hola, {usuario.nombre}
                  </span>
                  <button
                    type="button"
                    className={estilos.botonPildora}
                    onClick={logout}
                  >
                    Cerrar sesión
                  </button>
                </div>
              ) : (
                <div className={estilos.grupoAuth}>
                  <NavLink
                    to="/inicio-sesion"
                    className={({ isActive }) =>
                      `${estilos.enlaceAuth} ${isActive ? estilos.enlaceAuthActivo : ""}`
                    }
                  >
                    Iniciar sesión
                  </NavLink>
                  <NavLink
                    to="/registro-usuario"
                    className={estilos.botonPildora}
                  >
                    Registrarse
                  </NavLink>
                </div>
              )}

              <div className={`d-none d-lg-flex ${estilos.redesNavbar}`}>
                <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <Icon.Facebook size={15} />
                </a>
                <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <Icon.Instagram size={15} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;