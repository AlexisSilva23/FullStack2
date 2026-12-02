import { useState } from "react";
import estilo from "./contacto.module.css";

function Contacto() {
    const [nombre, setNombre] = useState("");
    const [correo, setCorreo] = useState("");
    const [mensaje, setMensaje] = useState("");

    function enviarMensaje(e) {
        e.preventDefault();

        if (nombre.trim() === "") {
            alert("Por favor, ingrese su nombre completo.");
            return;
        }

        if (correo.trim() === "") {
            alert("Por favor, ingrese su correo.");
            return;
        }

        if (mensaje.trim() === "") {
            alert("Por favor, escriba el mensaje.");
            return;
        }

        console.log("Los siguientes datos fueron enviados: ", { nombre, correo, mensaje });

        alert("¡Mensaje enviado con éxito!");
    }

    return (
        <main className={`container ${estilo.pagina}`}>
            <div className={estilo.logoContenedor}>
                <img
                    src="/img/logoModerno.png"
                    alt="Mil Sabores"
                    className={estilo.logo}
                />
            </div>

            <div className="row justify-content-center">
                <div className="col-md-8 col-lg-7">
                    <section className={estilo.tarjeta}>
                        <header className={estilo.encabezado}>
                            <p className={estilo.kicker}>Estamos para ayudarte</p>
                            <h2 className={estilo.titulo}>CONTACTANOS</h2>
                        </header>

                        <form onSubmit={enviarMensaje}>
                            <div className="row">
                                <div className="col-12 mb-3">
                                    <label htmlFor="txtNombre" className={estilo.etiqueta}>
                                        NOMBRE COMPLETO
                                    </label>
                                    <input
                                        type="text"
                                        id="txtNombre"
                                        className={`form-control ${estilo.input}`}
                                        placeholder="Ej: Neymar Junior"
                                        value={nombre}
                                        onChange={(e) => setNombre(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="col-12 mb-3">
                                    <label htmlFor="txtCorreo" className={estilo.etiqueta}>
                                        CORREO
                                    </label>
                                    <input
                                        type="email"
                                        id="txtCorreo"
                                        className={`form-control ${estilo.input}`}
                                        placeholder="Ej: NeymarJunior10@duocuc.cl"
                                        value={correo}
                                        onChange={(e) => setCorreo(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="col-12 mb-3">
                                    <label htmlFor="txtMensaje" className={estilo.etiqueta}>
                                        MENSAJE
                                    </label>
                                    <textarea
                                        id="txtMensaje"
                                        className={`form-control ${estilo.input}`}
                                        rows="5"
                                        placeholder="ESCRIBA EL MENSAJE...."
                                        value={mensaje}
                                        onChange={(e) => setMensaje(e.target.value)}
                                        required
                                    ></textarea>
                                </div>
                            </div>

                            <div className={estilo.acciones}>
                                <button
                                    type="button"
                                    onClick={enviarMensaje}
                                    className={estilo.botonCafe}
                                >
                                    ENVIAR MENSAJE
                                </button>
                            </div>
                        </form>
                    </section>
                </div>
            </div>
        </main>
    );
}

export default Contacto;