import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  const nombre = "Jetzan";
  const carrera = "Ingeniería en Sistemas";
  const edad = 20;
  const mensaje = edad >= 18 ? "Eres Mayor de edad" : "Eres menor de edad";
  return (
    <div className="contenedor">
      <div className="tarjeta">
        <h1 >Mi perfil</h1>
        <img className="imagen" src="/images/foto.jpeg" alt="Mi foto" />
        <p>
          <strong>Nombre: </strong>
          {nombre}
        </p>
        <p>
          <strong>Carrera: </strong>
          {carrera}
        </p>
        <p>
          <strong>Edad: </strong>
          {edad}
        </p>

        <p>{mensaje}</p>
      </div>
    </div>
  );
}

export default App;
