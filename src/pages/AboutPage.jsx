export default function AboutPage() {
  return (
    <section className="container py-5" style={{ maxWidth: "720px" }}>
      <h1 className="mb-4">Chi siamo</h1>

      <p className="lead">
        Ex Libris è una libreria virtuale indipendente: un catalogo di libri
        scelti uno per uno.
      </p>

      <p>
        Il nome viene dal timbro che si mette sulla prima pagina di un libro per
        dire "questo è mio": un segno di affetto per i libri che si
        custodiscono.
      </p>

      <h2 className="h4 mt-5 mb-3">Il progetto</h2>
      <p>
        Ex Libris è il progetto finale del corso Full Stack Developer di
        Boolean. È un'applicazione full stack con un database MySQL gestito con
        Prisma, un'API REST in Express e un'interfaccia in React. L'area
        riservata è protetta con Auth0.
      </p>
    </section>
  );
}
