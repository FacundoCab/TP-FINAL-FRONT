import Card from "../Card/Card";
import "../../styles/shop.css";

function Shop() {
  const calleras = [
    {
      imagen: "/img/calleras good grip.jpeg",
      titulo: "Callera Good Grip",
      precio: "$35.000",
      descripcion: "",
    },
    {
      imagen: "/img/calleras lona grip.jpeg",
      titulo: "Callera Lona Grip",
      precio: "$40.000",
      descripcion: "",
    },
    {
      imagen: "/img/calleras lona strong.jpeg",
      titulo: "Callera Lona Strong",
      precio: "$45.000",
      descripcion: "",
    },
    ];

    const accesorios = [
  {
    imagen: "/img/cinto goodgrip negro.jpeg",
    titulo: "Cinto GoodGrip",
    precio: "$50.000",
    descripcion: "",
  },
  {
    imagen: "/img/mochila rx236.jpeg",
    titulo: "Mochila RX236",
    precio: "$80.000",
    descripcion: "",
  },
  {
    imagen: "/img/muñequeras de tela.jpeg",
    titulo: "Muñequeras RX236",
    precio: "$12.000",
    descripcion: "",
  },
];

const indumentaria = [
  {
    imagen: "/img/remera more reps.jpeg",
    titulo: "Musculosa More Reps",
    precio: "$15.000",
    descripcion: "",
  },
  {
    imagen: "/img/remera negra goodgrip.jpeg",
    titulo: "Musculosa Good Negra",
    precio: "$15.000",
    descripcion: "",
  },
  {
    imagen: "/img/remera rosa goodgrip.jpeg",
    titulo: "Musculosa Good Rosa",
    precio: "$15.000",
    descripcion: "",
  },
];

  return (
    <section id="shop">
      <h1 className="titulo-seccion">Catálogo</h1>

      <h2 className="titulo-seccion">Calleras</h2>

      <div className="gallery">
        {calleras.map((producto, index) => (
          <Card
            key={index}
            imagen={producto.imagen}
            titulo={producto.titulo}
            precio={producto.precio}
            descripcion={producto.descripcion}
          />
        ))}
      </div>

      <h2 className="titulo-seccion">Accesorios</h2>

        <div className="gallery">
        {accesorios.map((producto, index) => (
        <Card
        key={index}
        imagen={producto.imagen}
        titulo={producto.titulo}
        precio={producto.precio}
        descripcion={producto.descripcion}
        />
        ))}
        </div>

        <h2 className="titulo-seccion">Indumentaria</h2>

        <div className="gallery">
        {indumentaria.map((producto, index) => (
        <Card
        key={index}
        imagen={producto.imagen}
        titulo={producto.titulo}
        precio={producto.precio}
        descripcion={producto.descripcion}
        />
        ))}
        </div>      
    </section>
  );
}

export default Shop;