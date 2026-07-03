import { useState } from "react";
import "../../styles/contacto.css";

function Contact() {
  const [formulario, setFormulario] = useState({
    nombre: "",
  email: "",
  edad: "",
  telefono: "",
  deporte: "",
  lesiones: "",
  objetivo: "",
  mensaje: ""
  });

  const handleChange = (e) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  console.log("Formulario enviado:");
  console.log(formulario);

  alert("Mensaje enviado correctamente");

  setFormulario({
  nombre: "",
  email: "",
  edad: "",
  telefono: "",
  deporte: "",
  lesiones: "",
  objetivo: "",
  mensaje: "",
  });
};

  const handleReset = () => {
    setFormulario({
  nombre: "",
  email: "",
  edad: "",
  telefono: "",
  deporte: "",
  lesiones: "",
  objetivo: "",
  mensaje: "",
  });
  };

  return (
    <section id="contacto">
  <form
  className="formulario"
  onSubmit={handleSubmit}
  onReset={handleReset}
>

    <h2>CONTACTO</h2>

    <input
      type="text"
      name="nombre"
      placeholder="Nombre Y Apellido"
      value={formulario.nombre}
      onChange={handleChange}
    />

    <input
      type="email"
      name="email"
      placeholder="Email"
      value={formulario.email}
      onChange={handleChange}
    />

    <div className="fila">
      <input
        type="number"
        name="edad"
        placeholder="Edad"
        value={formulario.edad}
      onChange={handleChange}
      />

      <input
        type="tel"
        name="telefono"
        placeholder="Teléfono"
        value={formulario.telefono}
        onChange={handleChange}
          />
      </div>

    <input
       type="text"
      name="deporte"
      placeholder="¿Qué otro deporte has practicado?"
      value={formulario.deporte}
      onChange={handleChange}
      />

    <select
      name="lesiones"
      value={formulario.lesiones}
      onChange={handleChange}
    >
      <option value="">¿Tuviste lesiones?</option>
      <option value="si">Sí</option>
      <option value="no">No</option>
      </select>

    <select
      name="objetivo"
      value={formulario.objetivo}
      onChange={handleChange}
      >
        <option value="">Objetivo de entrenamiento</option>
        <option value="Perder peso">Perder peso</option>
        <option value="Ganar masa muscular">Ganar masa muscular</option>
        <option value="Mejorar rendimiento">Mejorar rendimiento</option>
        <option value="Competir">Competir</option>
        <option value="Salud y bienestar">Salud y bienestar</option>
    </select>

    <textarea
      rows="5"
      name="mensaje"
      value={formulario.mensaje}
      onChange={handleChange}
      placeholder="Escribí tu mensaje"
    ></textarea>

    <div className="botones">
      <button type="reset">Limpiar</button>
      <button type="submit">Enviar</button>
    </div>

  </form>
</section>
  );
}

export default Contact;