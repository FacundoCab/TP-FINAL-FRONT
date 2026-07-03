import Card from "../Card/Card";

function Gallery() {
  const cards = [
    {
      imagen: "/img/1.jpeg",
      titulo: "Cross Training",
      descripcion: "Entrenamientos de alta intensidad."
    },
    {
      imagen: "/img/2.PNG",
      titulo: "Musculación",
      descripcion: "Desarrollá fuerza y masa muscular."
    },
    {
      imagen: "/img/3.PNG",
      titulo: "Funcional",
      descripcion: "Mejorá tu rendimiento físico."
    }
  ];

  return (
    <section className="gallery">
      {cards.map((card, index) => (
        <Card
          key={index}
          imagen={card.imagen}
          titulo={card.titulo}
          descripcion={card.descripcion}
        />
      ))}
    </section>
  );
}

export default Gallery;