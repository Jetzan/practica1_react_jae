import { useState } from "react";
import "./App.css";
import Tarjeta from "./Tarjeta";

function App() {
  const personas = [
    ,
    {
      nombre: "Carlos Pérez",
      carrera: "Ingeniería en Sistemas",
      edad: "22",
      imagen: "https://randomuser.me/api/portraits/men/12.jpg",
    },
    {
      nombre: "Ana López",
      carrera: "Medicina",
      edad: "21",
      imagen: "https://randomuser.me/api/portraits/women/11.jpg",
    },
    {
      nombre: "Luis García",
      carrera: "Arquitectura",
      edad: "23",
      imagen: "https://randomuser.me/api/portraits/men/14.jpg",
    },
  ];
  return <div className="contenedor">
    {
      personas.map((persona,index)=>(
        <Tarjeta 
          key={index}
          nombre={persona.nombre}
          carrera={persona.carrera}
          edad={persona.edad}
          imagen={persona.imagen}
        />
      ))
    }
  </div>;
}

export default App;
