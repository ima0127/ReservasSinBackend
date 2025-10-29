import { useState } from "react";
import Reservas from "./Reservas";
import ReservasPendientes from "./components/ReservasPendientes";
import ReservasHechas from "./components/reservasHechas";

function App() {
  const [pestana, setPestana] = useState("form"); 

  return (
    <div>
      {pestana === "form" && <Reservas />}
      {pestana === "pendientes" && <ReservasPendientes />}
      {pestana === "hechas" && <ReservasHechas />}
      
      <nav className="navMenu">
        <button className="btnFunciones" onClick={() => setPestana("form")}>Reservar</button>
        <button className="btnFunciones" onClick={() => setPestana("pendientes")}>Pendientes</button>
        <button className="btnFunciones" onClick={() => setPestana("hechas")}>Historial</button>
      </nav>
    </div>
  );
}

export default App;


