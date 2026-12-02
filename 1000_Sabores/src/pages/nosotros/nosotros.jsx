import estilos from "./nosotros.module.css";

function Nosotros() {
  return (
    <main className={`container ${estilos.pagina}`}>
      <header className={estilos.encabezado}>
        <p className={estilos.kicker}>Tradición artesanal</p>
        <h1 className={estilos.tituloPrincipal}>Nosotros</h1>
      </header>

      <div className="row g-4 mb-5">
        <div className="col-lg-6">
          <section className={estilos.tarjetaHistoria}>
            <span className={estilos.etiqueta}>50° Aniversario</span>
            <h2 className={estilos.tituloBloque}>
              Nuestra Historia: Celebrando 50 años dando sabores
            </h2>
            <p className={estilos.parrafo}>
              Bienvenidos a <strong>Pasteleria Mil Sabores!</strong> Nuestra pasteleria empezo desde cero fue todo una idea al principio y con el tiempo esa idea crecio y se convirtio en algo grande dando felicidad a cada uno de nuestros clientes.
            </p>
            <p className={estilos.parrafo}>
              Hoy estamos celebrando nuestro aniversario numero 50 y queremos agradecer dando una mejora en nuestra pagina web para que nuestros clientes sientan nuestro cariño entendiendo como nos sentimos con ellos.
            </p>
          </section>
        </div>

        <div className="col-lg-6">
          <section className={estilos.tarjetaHistoria}>
            <span className={estilos.etiqueta}>Nuestra Esencia</span>
            <h2 className={estilos.tituloBloque}>Sobre nuestra pasteleria</h2>
            <p className={estilos.parrafo}>
              Llevamos 50 años en este rubro, partiendo desde una pequeña pasteleria con apenas 3 sabores, pero con mucho tiempo, dedicacion y sabores salimos adelante.
            </p>
            <p className={estilos.parrafo}>
              Sobre todo gracias a los fieles clientes que siguen confiando en la pasteleria, y que permiten que sigamos creciendo en todas las areas disponibles y mejorando nuestros queridisimos sabores!
            </p>
          </section>
        </div>
      </div>

      <section className={estilos.convenio}>
        <svg
          className={estilos.curvasConvenio}
          viewBox="0 0 1200 260"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M-20 190 C140 120, 290 230, 480 150 C670 70, 860 210, 1220 120" />
          <circle cx="1110" cy="65" r="22" />
        </svg>

        <div className={estilos.contenidoConvenio}>
          <span className={estilos.etiqueta}>Alianza Institucional</span>
          <h2 className={estilos.tituloConvenio}>Convenio Duoc UC</h2>
          <p className={estilos.parrafoConvenio}>
            En el marco de nuestro <strong>50° aniversario</strong>, nos llena de orgullo anunciar nuestra alianza con Duoc UC. Como muestra de agradecimiento por el constante apoyo que la institución y su comunidad han brindado a nuestro emprendimiento, queremos celebrar junto a ustedes.
          </p>
          <p className={estilos.destacadoConvenio}>
            Todos los estudiantes de Duoc UC que se registren con su correo institucional recibirán de regalo una torta totalmente gratis en el día de su cumpleaños. ¡Es nuestra manera de devolverles el cariño!
          </p>
        </div>
      </section>

      <section className={estilos.equipoSeccion}>
        <header className={estilos.encabezadoEquipo}>
          <p className={estilos.kicker}>Créditos del proyecto</p>
          <h2 className={estilos.tituloEquipo}>Equipo de Desarrolladores</h2>
        </header>

        <div className="row g-4 justify-content-center">
          <div className="col-md-4">
            <div className={estilos.tarjetaDev}>
              <div className={estilos.circuloIcono}>
                <i className="bi bi-layout-text-window-reverse"></i>
              </div>
              <h3 className={estilos.nombreDev}>Alexis Silva</h3>
              <p className={estilos.rolDev}>
                Encargado de la estructura HTML y diseño de las vistas: Home, Productos, Detalles Productos, Carrito Compras, Iniciar Sesion.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className={estilos.tarjetaDev}>
              <div className={estilos.circuloIcono}>
                <i className="bi bi-window-sidebar"></i>
              </div>
              <h3 className={estilos.nombreDev}>Felipe Yefi</h3>
              <p className={estilos.rolDev}>
                Encargado de la estructura HTML y diseño de las vistas: Registro Usuario, Nosotros, Blogs, Contactos.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className={estilos.tarjetaDev}>
              <div className={estilos.circuloIcono}>
                <i className="bi bi-gear-fill"></i>
              </div>
              <h3 className={estilos.nombreDev}>Joaquin Rodriguez</h3>
              <p className={estilos.rolDev}>
                Encargado de la estructura HTML y diseño de las vistas: Home Administrativo, Nuevo Producto/Editar Producto, Usuarios, Nuevo Usuarios/Editar Usuarios.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Nosotros;