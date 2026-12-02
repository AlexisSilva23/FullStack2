import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/navbar/navbar";
import estilos from "./registroUsuario.module.css";

function RegistroUsuario() {
    const [nombre, setNombre] = useState("");
    const [apellido, setApellido] = useState("");
    const [fechaNacimiento, setFechaNacimiento] = useState("");
    const [correo, setCorreo] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [region, setRegion] = useState("");
    const [comuna, setComuna] = useState("");

    function registrar(e) {
        e.preventDefault();

        if (nombre.trim() === "") {
            alert("Por favor, ingrese su nombre.");
            return;
        }

        if (apellido.trim() === "") {
            alert("Por favor, ingrese su apellido.");
            return;
        }

        if (fechaNacimiento === "") {
            alert("Por favor, ingrese su fecha de nacimiento.");
            return;
        }

        if (correo.trim() === "") {
            alert("Por favor, ingrese su correo electronico.");
            return;
        }

        if (password.trim() === "") {
            alert("Por favor, ingrese una contraseña.");
            return;
        }

        if (confirmPassword.trim() === "") {
            alert("Por favor, confirme su contraseña.");
            return;
        }

        if (password !== confirmPassword) {
            alert("Las contraseñas no coinciden.");
            return;
        }

        if (region === "") {
            alert("Por favor, seleccione una region.");
            return;
        }

        if (comuna === "") {
            alert("Por favor, seleccione una comuna.");
            return;
        }

        const datosUsuario = { nombre, apellido, fechaNacimiento, correo, password, region, comuna };

        console.log("Los siguientes datos fueron guardados: ", datosUsuario);

        if (correo.toLowerCase().endsWith("@duocuc.cl")) {
            alert("¡Registro hecho con éxito! 🎉\n\nComo estudiante de Duoc UC, tienes derecho a una TORTA GRATIS en tu cumpleaños.");
        } else {
            alert("¡Registro hecho con éxito!");
        }
    }

    return (
        <>
            <Navbar />

            <main className={`container ${estilos.pagina}`}>
                <div className={estilos.logoContenedor}>
                    <img
                        src="/img/logoModerno.png"
                        alt="Mil Sabores"
                        className={estilos.logo}
                    />
                </div>

                <div className="row justify-content-center">
                    <div className="col-md-10 col-lg-8">
                        <section className={estilos.tarjeta}>
                            <header className={estilos.encabezado}>
                                <p className={estilos.kicker}>Crear cuenta</p>
                                <h2 className={estilos.titulo}>SE PARTE DE NUESTROS SABORES</h2>
                            </header>

                            <form>
                                <div className="row">
                                    <div className="col-md-6 mb-3">
                                        <label htmlFor="txtNombre" className={estilos.etiqueta}>
                                            Nombre:
                                        </label>
                                        <input
                                            type="text"
                                            id="txtNombre"
                                            className={`form-control ${estilos.input}`}
                                            placeholder="Ej: Pedro Antonio"
                                            value={nombre}
                                            onChange={(e) => setNombre(e.target.value)}
                                            required
                                        />
                                    </div>

                                    <div className="col-md-6 mb-3">
                                        <label htmlFor="txtApellido" className={estilos.etiqueta}>
                                            Apellido:
                                        </label>
                                        <input
                                            type="text"
                                            id="txtApellido"
                                            className={`form-control ${estilos.input}`}
                                            placeholder="Ej: Santos Quintos"
                                            value={apellido}
                                            onChange={(e) => setApellido(e.target.value)}
                                            required
                                        />
                                    </div>

                                    <div className="col-md-6 mb-3">
                                        <label htmlFor="txtFechaNacimiento" className={estilos.etiqueta}>
                                            Fecha de Nacimiento:
                                        </label>
                                        <input
                                            type="date"
                                            id="txtFechaNacimiento"
                                            className={`form-control ${estilos.input}`}
                                            value={fechaNacimiento}
                                            onChange={(e) => setFechaNacimiento(e.target.value)}
                                            required
                                        />
                                    </div>

                                    <div className="col-md-6 mb-3">
                                        <label htmlFor="txtCorreo" className={estilos.etiqueta}>
                                            Correo Electronico:
                                        </label>
                                        <input
                                            type="email"
                                            id="txtCorreo"
                                            className={`form-control ${estilos.input}`}
                                            placeholder="Ej: AntonioQuinto@duocuc.cl"
                                            value={correo}
                                            onChange={(e) => setCorreo(e.target.value)}
                                            required
                                        />
                                    </div>

                                    <div className="col-md-6 mb-3">
                                        <label htmlFor="txtPassword" className={estilos.etiqueta}>
                                            Contraseña:
                                        </label>
                                        <input
                                            type="password"
                                            id="txtPassword"
                                            className={`form-control ${estilos.input}`}
                                            placeholder="Ingrese su Contraseña"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                        />
                                    </div>

                                    <div className="col-md-6 mb-3">
                                        <label htmlFor="txtConfirmPassword" className={estilos.etiqueta}>
                                            Confirme Contraseña:
                                        </label>
                                        <input
                                            type="password"
                                            id="txtConfirmPassword"
                                            className={`form-control ${estilos.input}`}
                                            placeholder="Ingrese su Contraseña de nuevo"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            required
                                        />
                                    </div>

                                    <div className="col-md-6 mb-3">
                                        <label htmlFor="selRegion" className={estilos.etiqueta}>
                                            Region:
                                        </label>
                                        <select
                                            id="selRegion"
                                            className={`form-select ${estilos.input}`}
                                            value={region}
                                            onChange={(e) => setRegion(e.target.value)}
                                            required
                                        >
                                            <option value="">Seleccione la region...</option>
                                            <option value="RM">Región Metropolitana</option>
                                        </select>
                                    </div>

                                    <div className="col-md-6 mb-3">
                                        <label htmlFor="selComuna" className={estilos.etiqueta}>
                                            Comuna:
                                        </label>
                                        <select
                                            id="selComuna"
                                            className={`form-select ${estilos.input}`}
                                            value={comuna}
                                            onChange={(e) => setComuna(e.target.value)}
                                            required
                                        >
                                            <option value="">Seleccione la comuna...</option>
                                            <option value="san_ramon">San Ramón</option>
                                        </select>
                                    </div>
                                </div>

                                <div className={estilos.acciones}>
                                    <button
                                        type="button"
                                        onClick={registrar}
                                        className={estilos.botonCafe}
                                    >
                                        REGISTRARSE
                                    </button>
                                </div>
                            </form>

                            <p className={estilos.pieFormulario}>
                                ¿Ya tienes una cuenta?{" "}
                                <Link to="/inicio-sesion" className={estilos.enlaceLogin}>
                                    Inicia sesión aquí
                                </Link>
                            </p>
                        </section>
                    </div>
                </div>
            </main>
        </>
    );
}

export default RegistroUsuario;