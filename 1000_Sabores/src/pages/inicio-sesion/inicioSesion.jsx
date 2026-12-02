import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/navbar/navbar";
import { useAuth } from "../../context/authContext";
import estilos from "./inicioSesion.module.css";

function InicioSesion() {
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (correo === "" || password === "") {
      setError("Todos los campos son obligatorios");
      return;
    }

    const resultado = await login(correo, password);

    if (resultado.ok) {
      navigate("/");
    } else {
      setError(resultado.error);
    }
  };

  return (
    <>
      <Navbar />

      <main className={`container ${estilos.pagina}`}>
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <section className={estilos.tarjeta}>
              <header className={estilos.encabezado}>
                <img
                  src="/img/logoModerno.png"
                  alt="Logo"
                  className={estilos.logo}
                />
                <p className={estilos.kicker}>Acceso clientes</p>
                <h2 className={estilos.titulo}>PASTELERIA MIL SABORES</h2>
              </header>

              {error && (
                <div className={`alert alert-danger ${estilos.alerta}`}>
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="correo" className={estilos.etiqueta}>
                    Correo electronico
                  </label>
                  <input
                    id="correo"
                    className={`form-control ${estilos.input}`}
                    type="email"
                    placeholder="Ej: AntonioQuinto@duocuc.cl"
                    value={correo}
                    onChange={(e) => setCorreo(e.target.value)}
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="password" className={estilos.etiqueta}>
                    Contraseña
                  </label>
                  <input
                    id="password"
                    className={`form-control ${estilos.input}`}
                    type="password"
                    placeholder="Ej: 123456789"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>

                <div className="d-grid">
                  <button
                    className={estilos.botonSubmit}
                    type="submit"
                  >
                    INICIAR SESION
                  </button>
                </div>
              </form>

              <p className={estilos.pieFormulario}>
                ¿Aún no tienes cuenta?{" "}
                <Link to="/registro-usuario" className={estilos.enlaceRegistro}>
                  Regístrate aquí
                </Link>
              </p>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}

export default InicioSesion;