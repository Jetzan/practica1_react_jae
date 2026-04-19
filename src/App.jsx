import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  const nombre = "Jetzan";
  const carrera = "Ingeniería en Sistemas";
  const edad = 20;
  const color = "#f0f8ff";

  const mensaje = edad >= 18 ? "Eres Mayor de edad" : "Eres menor de edad";
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        backgroundColor: "#eaeaea",
      }}
    >
      <div
        style={{
          backgroundColor: color,
          padding: "25px",
          borderRadius: "15px",
          width: "300px",
          textAlign: "center",
          boxShadow: "0px 4px 10px rgba(0,0,0,0.2)",
          border: "2px solid #ccc",
        }}
      >
        <h1 style={{color:"black"}}>Mi perfil</h1>
        <img
          src="/images/foto.jpeg"
          alt="Mi foto"
          style={{
            width: "150px",
            height: "150px",
            borderRadius: "50%",
            objectFit: "cover",
            marginBottom: "10px",
          }}
        />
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
