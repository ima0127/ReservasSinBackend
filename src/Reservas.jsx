import { useState } from "react";
import "./reservas.css";

function Reservas() {
  const [mostrarFacilidades, setMostrarFacilidades] = useState(false);
  const [mostrarUtensilios, setMostrarUtensilios] = useState(false);
  const [utensilios, setUtensilios] = useState([{ id: 1, value: "", cantidad: 1 }]);

  const agregarUtensilio = () => {
    if (utensilios.length >= 3) {
      alert("Solo se pueden agregar hasta 3 utensilios.");
      return;
    }
    setUtensilios([...utensilios, { id: Date.now(), value: "", cantidad: 1 }]);
  };

  const eliminarUtensilio = (id) => {
    setUtensilios(utensilios.filter((u) => u.id !== id));
  };

  const handleUtensilioChange = (id, value, cantidad) => {
    setUtensilios(
      utensilios.map((u) =>
        u.id === id ? { ...u, value: value, cantidad: cantidad } : u
      )
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const datosReserva = {
      socio: e.target.socio.value,
      facilidad: mostrarFacilidades ? e.target.facilidad.value : "",
      utensilios: mostrarUtensilios ? utensilios.map(u => u.value) : [],
      cantidad: mostrarUtensilios ? utensilios.map(u => u.cantidad) : [],
      fecha: e.target.fecha.value,
      hora: e.target.hora.value,
      duracion: e.target.duracion.value,
      estado: "hecha"
    };
  };

  return (
    <div>  
      <header>
        <h1 className="titulo">Reservas</h1>
      </header>
      <div className="header-bottom">
        <div className="menu-right">
          <ul>
            <li onClick={() => navigate("/")}>Home</li>
            <li onClick={() => navigate("/cobros")}>Cobros</li>
            <li onClick={() => navigate("/reservas")}>Reservas</li>
            <li onClick={() => navigate("/historial")}>Socios agregados</li>
          </ul>
        </div>
      </div>

      <main>
        <form id="formReservas" onSubmit={handleSubmit}>
          <label htmlFor="socio">ID Socio:</label>
          <input type="text" id="socio" name="socio" required />

          <p>¿Qué desea reservar?</p>

          <label>
            <input
              type="checkbox"
              checked={mostrarFacilidades}
              onChange={() => setMostrarFacilidades(!mostrarFacilidades)}
            />{" "}
            Facilidad
          </label>

          <label>
            <input
              type="checkbox"
              checked={mostrarUtensilios}
              onChange={() => setMostrarUtensilios(!mostrarUtensilios)}
            />{" "}
            Utensilios
          </label>

          {mostrarFacilidades && (
            <div id="bloqueFacilidades">
              <label htmlFor="facilidad">Tipo de facilidades:</label>
              <select id="facilidad" name="facilidad">
                <option value="">Seleccione una facilidad</option>
                <option value="basquet">Básquet</option>
                <option value="futbol">Fútbol</option>
                <option value="tenis">Tenis</option>
                <option value="beisbol">Béisbol</option>
                <option value="voleibol">Voleibol</option>
                <option value="piscina">Piscina</option>
                <option value="eventos">Área de eventos</option>
              </select>
            </div>
          )}

          {mostrarUtensilios && (
            <div id="bloqueUtensilios">
              {utensilios.map((u) => (
                <div key={u.id} className="utensilio-item">
                  <label>Seleccione utensilio:</label>
                  <select
                    name="utensilios"
                    value={u.value}
                    onChange={(e) => handleUtensilioChange(u.id, e.target.value, u.cantidad)}
                  >
                    <option value="">Seleccione un utensilio</option>
                    <option value="chalecosFlotadores">Chalecos flotadores</option>
                    <option value="kitCumpleanos">Kit de cumpleaños</option>
                    <option value="pelotasBasquet">Pelotas de básquet</option>
                    <option value="chalecosBasquet">Chalecos de básquet</option>
                    <option value="pelotasFutbol">Pelotas de fútbol</option>
                    <option value="chalecosFutbol">Chalecos de fútbol</option>
                    <option value="conosFutbol">Conos de fútbol</option>
                    <option value="pelotasTenis">Pelotas de tenis</option>
                    <option value="raquetasTenis">Raquetas de tenis</option>
                    <option value="pelotasBeisbol">Pelotas de béisbol</option>
                    <option value="batesBeisbol">Bates de béisbol</option>
                    <option value="guantesBeisbol">Guantes de béisbol</option>
                  </select>

                  <label>Cantidad:</label>
                  <input
                    type="number"
                    min="1"
                    max="3"
                    value={u.cantidad}
                    onChange={(e) =>
                      handleUtensilioChange(u.id, u.value, parseInt(e.target.value))
                    }
                  />

                  {u.id !== 1 && (
                    <button
                      type="button"
                      className="btn-remove"
                      onClick={() => eliminarUtensilio(u.id)}
                    >
                      Eliminar
                    </button>
                  )}
                </div>
              ))}
              <button id="btnPlus" type="button" onClick={agregarUtensilio}>
                +
              </button>
            </div>
          )}

          <label htmlFor="fecha">Fecha:</label>
          <input type="date" id="fecha" name="fecha" required />

          <label htmlFor="hora">Hora de inicio:</label>
          <select id="hora" name="hora">
            {["08","09","10","11","12","13","14","15","16","17"].map((h) => (
              <option key={h} value={`${h}:00`}>{h}:00</option>
            ))}
          </select>

          <label htmlFor="duracion">Duración (en horas, máx. 5):</label>
          <select id="duracion" name="duracion">
            {[1,2,3,4,5].map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>

          <button className="btnMenu" type="submit">Guardar</button>
          <button className="btnMenu" type="reset">Borrar</button>
        </form>
      </main>
    </div>
  );
}

export default Reservas;
