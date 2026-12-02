import estilos from "./blog.module.css";

function BlogHistoria() {
    return (
        <article className={estilos.seccionEditorial}>
            <svg
                className={estilos.curvasFondo}
                viewBox="0 0 1200 460"
                preserveAspectRatio="none"
                aria-hidden="true"
            >
                <path d="M-20 340 C120 260, 260 410, 440 310 C610 215, 760 360, 960 280 C1080 230, 1150 260, 1220 210" />
                <path d="M980 40 C1060 95, 1020 190, 1130 225" />
            </svg>

            <div className={`row align-items-center g-4 g-lg-5 ${estilos.contenido}`}>
                {/* Foto a la izquierda, igual que el bloque principal de referencia */}
                <div className="col-lg-6">
                    <div className={estilos.marcoFotoPrincipal}>
                        <img
                            src="/img/pastel.felipe.tres.jpg"
                            className={estilos.foto}
                            alt="Historia de Mil Sabores"
                        />
                    </div>
                </div>

                {/* Texto limpio a la derecha */}
                <div className="col-lg-6">
                    <span className={estilos.etiqueta}>BLOG #1</span>
                    <h2 className={estilos.tituloBloque}>Nuestra historia</h2>

                    <p className={estilos.textoDestacado}>
                        Bienvenidos al blog de <strong>Pastelería Mil Sabores</strong>. En este espacio queremos compartir detalles de nuestra historia, cómo se generó todo y qué nos motivó a trabajar en serio con los pasteles.
                    </p>

                    <p className={estilos.bajadaEditorial}>
                        Descubre cómo un pequeño cuaderno de recetas familiares se transformó en la pastelería favorita de tu barrio.
                    </p>

                    <p className={estilos.parrafo}>
                        Nuestra historia no abarca tanto tiempo, pero es inspiradora al ver cómo todo se transformó tan rápido en una pastelería de renombre. Como ya se sabe, somos 3 dueños, y todo comenzó con la motivación de hacer realidad lo que escribíamos en nuestros cuadernos, presentando nuestros productos solamente a conocidos.
                    </p>

                    <p className={estilos.parrafo}>
                        Lo que era solo momentáneo, con el tiempo se convirtió en algo mágico. Nos propusimos cumplir el sueño de crear esta pastelería y con perseverancia se logró. Nos esforzamos demasiado sabiendo la competencia que hay en este mercado, y con el tiempo, el boca a boca hizo que nuestros productos sonaran mucho más.
                    </p>

                    <p className={estilos.parrafo}>
                        Ahora con esta página buscamos llegar a más gente para poder contentarlos cada día. Estamos muy agradecidos con quienes nos apoyan; sepan que todo lo que hacemos es con cariño.
                    </p>
                </div>
            </div>
        </article>
    );
}

function BlogCuriosidades() {
    return (
        <article className={estilos.seccionEditorial}>
            <svg
                className={estilos.curvasCuriosidades}
                viewBox="0 0 1200 520"
                preserveAspectRatio="none"
                aria-hidden="true"
            >
                <path d="M40 90 C140 160, 80 290, 210 340 C350 395, 480 280, 620 340 C790 410, 960 220, 1180 290" />
                <circle cx="1085" cy="145" r="28" />
            </svg>

            <div className={estilos.contenido}>
                <header className={estilos.encabezadoSeccion}>
                    <span className={estilos.etiqueta}>BLOG #2</span>
                    <h2 className={estilos.tituloSeccion}>
                        Curiosidades de <strong>nuestros clientes</strong>
                    </h2>
                    <p className={estilos.introSeccion}>
                        Aquí te contaremos curiosidades dando un enfoque a las preguntas generales que nos hacen en el día a día. Queremos darles el gusto de responderlas, ya que nos sentimos eternamente agradecidos.
                    </p>
                </header>

                {/* Bloque alternado: texto a la izquierda, foto a la derecha */}
                <div className={`row align-items-center g-4 g-lg-5 ${estilos.filaPregunta}`}>
                    <div className="col-lg-7 order-2 order-lg-1">
                        <h4 className={estilos.tituloPregunta}>
                            Pregunta 1#: ¿Nuestros productos son en verdad caseros?
                        </h4>
                        <p className={estilos.parrafo}>
                            <strong className={estilos.etiquetaRespuesta}>RESPUESTA:</strong>{" "}
                            Obviamente que nuestros productos son caseros y deliciosos, causando una gran felicidad a todos nuestros clientes. Tratamos de que sean lo más artesanales posibles para que se sienta esa dulzura que tanto nos caracteriza.
                        </p>
                    </div>
                    <div className="col-lg-5 order-1 order-lg-2">
                        <div className={estilos.marcoFotoSecundaria}>
                            <img
                                src="/img/pastel.felipe.jpg"
                                className={estilos.foto}
                                alt="Pastel casero"
                            />
                        </div>
                    </div>
                </div>

                <hr className={estilos.divisor} />

                {/* Bloque alternado: foto a la izquierda, texto a la derecha */}
                <div className="row align-items-center g-4 g-lg-5">
                    <div className="col-lg-5">
                        <div className={estilos.marcoFotoSecundaria}>
                            <img
                                src="/img/pastel.felipe.dos.jpg"
                                className={estilos.foto}
                                alt="Pastel Guinness"
                            />
                        </div>
                    </div>
                    <div className="col-lg-7">
                        <h4 className={estilos.tituloPregunta}>
                            Pregunta 2#: ¿Somos la mejor repostería del mundo por nuestro Récord Guinness?
                        </h4>
                        <p className={estilos.parrafo}>
                            <strong className={estilos.etiquetaRespuesta}>RESPUESTA:</strong>{" "}
                            En este caso, depende mucho a la persona que le preguntes. ¡Ojalá lo fuéramos! Hay pastelerías que pueden cumplir con eso; nosotros, con demostrar nuestro esfuerzo y carisma en cada pastel, nos sentimos contentos de darles las mejores experiencias gastronómicas. Por eso nos esforzamos a diario.
                        </p>
                    </div>
                </div>
            </div>
        </article>
    );
}

function Blog() {
    return (
        <main className={`container ${estilos.paginaBlog}`}>
            <header className={estilos.encabezadoPrincipal}>
                <p className={estilos.kicker}>Pastelería Artesanal</p>
                <h1 className={estilos.tituloPrincipal}>El Rincon Dulce</h1>
                <p className={estilos.subtituloPrincipal}>
                    Historias, curiosidades y mucho sabor.
                </p>
            </header>

            <BlogHistoria />
            <BlogCuriosidades />
        </main>
    );
}

export default Blog;