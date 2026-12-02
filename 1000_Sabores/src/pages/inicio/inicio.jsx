import { Link } from "react-router-dom";
import estilos from "./inicio.module.css";

function Inicio() {
  const pilares = [
    {
      titulo: "Tortas Clásicas\n& Tradición",
      imagen: "/img/TT001.jpg",
      alt: "Torta tradicional de almendras y guindas Mil Sabores",
      parrafos: [
        "Celebra medio siglo de historia con las recetas que han acompañado a generaciones. Cada bizcocho se hornea diariamente en nuestro taller, respetando los tiempos y secretos de la pastelería artesanal.",
        "Desde suaves capas de hojarasca y manjar de campo hasta combinaciones de lúcuma, nuez y crema pastelera fresca, pensadas para hacer de cada mesa un momento inolvidable.",
      ],
    },
    {
      titulo: "Pastelería\nCon & Sin Azúcar",
      imagen: "/img/PSA001.jpg",
      alt: "Torta glaseada de naranja sin azúcar Mil Sabores",
      parrafos: [
        "Disfruta de los clásicos más pedidos por nuestros clientes y de una cuidada variedad de tortas sin azúcar añadida, elaboradas con ingredientes seleccionados para mantener intacta su textura y sabor.",
        "Creemos que todos merecen celebrar sin excepciones; por eso creamos alternativas equilibradas y ligeras que conservan la suavidad y el carácter propio de nuestra casa.",
      ],
    },
    {
      titulo: "Especialidades\nde la Casa",
      imagen: "/img/TE002.jpg",
      alt: "Torta especial de dos pisos con rosas Mil Sabores",
      parrafos: [
        "Piezas de alta repostería diseñadas para cumpleaños, aniversarios y celebraciones donde cada detalle visual y cada bocado cuentan una historia.",
        "Combinamos técnicas tradicionales con terminaciones delicadas en frutas frescas de estación, chocolate seleccionado y rellenos preparados artesanalmente cada mañana.",
      ],
    },
  ];

  return (
    <main className={estilos.pagina}>
      {/* Hero minimalista boutique */}
      <section className={estilos.hero}>
        <div className="container">
          <img
            src="/img/logoModerno.png"
            alt="Pastelería Mil Sabores"
            className={estilos.logoHero}
          />
          <p className={estilos.kickerHero}>50 años de alta repostería artesanal</p>
          <h1 className={estilos.tituloHero}>
            El arte de compartir momentos dulces
          </h1>
          <p className={estilos.bajadaHero}>
            Recetas familiares perfeccionadas durante medio siglo, elaboradas cada día con dedicación, ingredientes nobles y el cariño de siempre.
          </p>
          <div className={estilos.accionesHero}>
            <Link to="/productos" className={estilos.botonPrincipal}>
              Explorar catálogo
            </Link>
          </div>
        </div>
      </section>

      {/* Sección editorial contextual de productos */}
      <section className={estilos.seccionContexto}>
        <svg
          className={estilos.trazosFondo}
          viewBox="0 0 1440 760"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <path d="M170 40 C130 90, 210 130, 165 180 C125 225, 195 270, 150 320" />
          <path d="M1260 30 C1310 85, 1225 140, 1280 195 C1325 240, 1245 295, 1295 350" />
          <path d="M290 670 L460 615 L520 675 L345 735 Z" />
          <path d="M290 670 L290 715 L345 765 L520 710 L520 675" />
          <path d="M315 692 L495 636" />
          <path d="M480 420 C610 350, 740 460, 890 385 C1030 315, 1180 420, 1360 360" />
          <path d="M880 610 C920 560, 980 580, 965 630 C950 675, 1020 695, 1055 645 C1085 600, 1145 620, 1130 670" />
          <circle cx="1325" cy="545" r="46" />
          <path d="M1290 545 C1310 520, 1340 570, 1360 545" />
        </svg>

        <div className={`container ${estilos.contenidoContexto}`}>
          <header className={estilos.encabezadoSeccion}>
            <h2 className={estilos.tituloSeccion}>
              Prueba Nuestros <span>Productos</span>
            </h2>
          </header>

          <div className="row g-5 justify-content-center">
            {pilares.map((item, idx) => (
              <article key={idx} className="col-md-6 col-lg-4">
                <div className={estilos.columna}>
                  <Link to="/productos" className={estilos.marcoFoto}>
                    <img
                      src={item.imagen}
                      alt={item.alt}
                      className={estilos.fotoVertical}
                    />
                  </Link>

                  <h3 className={estilos.tituloColumna}>{item.titulo}</h3>

                  <div className={estilos.cuerpoTexto}>
                    {item.parrafos.map((texto, i) => (
                      <p key={i} className={estilos.parrafo}>
                        {texto}
                      </p>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className={estilos.pieSeccion}>
            <Link to="/productos" className={estilos.enlaceCatalogo}>
              Ver todas nuestras tortas y especialidades →
            </Link>
          </div>
        </div>
      </section>

      {/* Sección Comunidad + Curiosidades y Sobre Nosotros */}
      <section className={`container ${estilos.seccionComunidadBloque}`}>
        <div className={estilos.bannerComunidad}>
          <h2 className={estilos.tituloComunidad}>
            Cada compra apoya a la comunidad
          </h2>
          <p className={estilos.textoComunidad}>
            Parte de lo que vendemos apoya a estudiantes de gastronomía y a emprendimientos de nuestro barrio.
          </p>
          <Link to="/nosotros" className={estilos.botonPildoraBorde}>
            Conoce nuestro impacto
          </Link>
        </div>

        <div className="row g-4 align-items-start">
          <div className="col-md-4">
            <article className={estilos.tarjetaEditorial}>
              <h3 className={estilos.tituloTarjeta}>
                Curiosidades de la pastelería{" "}
                <span className={estilos.numeroTarjeta}>#1</span>
              </h3>
              <p className={estilos.textoTarjeta}>
                Descubra cómo participamos en el Récord Guinness en 1995 por la torta más grande del mundo, lo que posicionó nuestra pastelería entre las mejores del mundo.
              </p>
              <Link to="/blogs" className={estilos.botonPildoraBorde}>
                Ir a blogs
              </Link>
            </article>
          </div>

          <div className="col-md-4">
            <article className={estilos.tarjetaEditorial}>
              <h3 className={estilos.tituloTarjeta}>
                Curiosidades de la pastelería{" "}
                <span className={estilos.numeroTarjeta}>#2</span>
              </h3>
              <p className={estilos.textoTarjeta}>
                Conozca el origen de nuestra reconocida torta de chocolate y por qué nuestros clientes siguen eligiéndola a pesar de llevar 50 años en el menú.
              </p>
              <Link to="/blogs" className={estilos.botonPildoraBorde}>
                Ir a blogs
              </Link>
            </article>
          </div>

          <div className="col-md-4">
            <article className={estilos.tarjetaEditorial}>
              <h3 className={estilos.tituloTarjeta}>Sobre nosotros</h3>
              <p className={estilos.textoTarjeta}>
                Llevamos 50 años en este rubro. Han habido muchos cambios, pero nuestra identidad sigue intacta: cada producto se hace con especial atención para nuestros consumidores, lo que nos distingue de la competencia y nos llevó a ser reconocidos mundialmente.
              </p>
              <Link to="/nosotros" className={estilos.botonPildoraBorde}>
                Conoce más sobre nosotros
              </Link>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Inicio;