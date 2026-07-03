import "../../styles/comunidad.css";

function Comunidad() {

  return (
    <section id="comunidad">

      <h2>Les presentamos a nuestros coaches</h2>

      <div className="coachs-class">

        <div className="indy-class">
          <h4>Andres Gareis "El Ruso"</h4>
          <p>Turno mañana</p>
          <img src="/img/ruso.jpeg" alt="Andres Gareis" className="img-class" />
        </div>

        <div className="indy-class">
          <h4>Angel Gagliardo</h4>
          <p>Turno mediodía</p>
          <img src="/img/angel.jpeg" alt="Angel Gagliardo" className="img-class" />
        </div>

        <div className="indy-class">
          <h4>Daiana Fischer</h4>
          <p>Turno tarde/noche</p>
          <img src="/img/dai.jpeg" alt="Daiana Fischer" className="img-class" />
        </div>

      </div>

      <h2>Nuestra comunidad</h2>

      <section className="container my-5">

  <div
  id="carouselComunidad"
  className="carousel slide"
  data-bs-ride="carousel"
>

  <div className="carousel-indicators">
    <button
      type="button"
      data-bs-target="#carouselComunidad"
      data-bs-slide-to="0"
      className="active"
    ></button>

    <button
      type="button"
      data-bs-target="#carouselComunidad"
      data-bs-slide-to="1"
    ></button>

    <button
      type="button"
      data-bs-target="#carouselComunidad"
      data-bs-slide-to="2"
    ></button>

    <button
      type="button"
      data-bs-target="#carouselComunidad"
      data-bs-slide-to="3"
    ></button>

    <button
      type="button"
      data-bs-target="#carouselComunidad"
      data-bs-slide-to="4"
    ></button>

    <button
      type="button"
      data-bs-target="#carouselComunidad"
      data-bs-slide-to="5"
    ></button>

    <button
      type="button"
      data-bs-target="#carouselComunidad"
      data-bs-slide-to="6"
    ></button>

    <button
      type="button"
      data-bs-target="#carouselComunidad"
      data-bs-slide-to="7"
    ></button>

    <button
      type="button"
      data-bs-target="#carouselComunidad"
      data-bs-slide-to="8"
    ></button>
  </div>

  <div className="carousel-inner">

    <div className="carousel-item active">
      <img src="/img/comu1.jpeg" className="d-block w-100" alt="Comunidad 1" />
    </div>

    <div className="carousel-item">
      <img src="/img/comu2.jpeg" className="d-block w-100" alt="Comunidad 2" />
    </div>

    <div className="carousel-item">
      <img src="/img/comu3.jpeg" className="d-block w-100" alt="Comunidad 3" />
    </div>

    <div className="carousel-item">
      <img src="/img/comu4.jpeg" className="d-block w-100" alt="Comunidad 4" />
    </div>

    <div className="carousel-item">
      <img src="/img/comu5.jpeg" className="d-block w-100" alt="Comunidad 5" />
    </div>

    <div className="carousel-item">
      <img src="/img/comu6.jpeg" className="d-block w-100" alt="Comunidad 6" />
    </div>

    <div className="carousel-item">
      <img src="/img/comu7.jpeg" className="d-block w-100" alt="Comunidad 7" />
    </div>

    <div className="carousel-item">
      <img src="/img/comu8.jpeg" className="d-block w-100" alt="Comunidad 8" />
    </div>

    <div className="carousel-item">
      <img src="/img/comu9.jpeg" className="d-block w-100" alt="Comunidad 9" />
    </div>

  </div>

  <button
    className="carousel-control-prev"
    type="button"
    data-bs-target="#carouselComunidad"
    data-bs-slide="prev"
  >
    <span className="carousel-control-prev-icon"></span>
  </button>

  <button
    className="carousel-control-next"
    type="button"
    data-bs-target="#carouselComunidad"
    data-bs-slide="next"
  >
    <span className="carousel-control-next-icon"></span>
  </button>

</div>

</section>

      <section className="video-1">

        <h2>
          Y no es mentira cuando decimos que nos divertimos un poco...
        </h2>

        <div className="video-2">

          <video width="600" controls>
            <source
              src="/img/WhatsApp Video 2026-04-23 at 17.39.34.mp4"
              type="video/mp4"
            />
          </video>

        </div>

      </section>

    </section>
  );
}

export default Comunidad;