import PropTypes from "prop-types";

function Card({ imagen, titulo, precio, descripcion }) {
  return (
    <div className="card">
      <img src={imagen} alt={titulo} />
      <h3>{titulo}</h3>
      <span className="precio">{precio}</span>
      <p>{descripcion}</p>
    </div>
  );
}

Card.propTypes = {
  imagen: PropTypes.string.isRequired,
  titulo: PropTypes.string.isRequired,
  precio: PropTypes.string.isRequired,
  descripcion: PropTypes.string.isRequired,
};

export default Card;