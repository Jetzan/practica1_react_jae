function Tarjeta ({nombre, carrera,edad, imagen}){

    const mensaje = edad >= 18? "Mayor de edad": "Menor de edad";
    return (
        <div className="tarjeta">
        <h1 >Mi perfil</h1>
        <img className="imagen" src={imagen} alt="foto" />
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


    )
}

export default Tarjeta;

