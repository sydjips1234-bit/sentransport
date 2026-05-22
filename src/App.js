import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [lignes, setLignes] = useState([]);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:5000/lignes")
      .then((response) => {
        setLignes(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Liste des lignes DDD</h1>

      {lignes.map((ligne) => (
        <div
          key={ligne.id}
          style={{
            border: "1px solid black",
            marginBottom: "15px",
            padding: "10px",
          }}
        >
          <h2>Ligne {ligne.numero}</h2>

          <p>
            <strong>Départ :</strong> {ligne.depart}
          </p>

          <p>
            <strong>Arrivée :</strong> {ligne.arrivee}
          </p>

          <p>
            <strong>Nombre d'arrêts :</strong> {ligne.arrets}
          </p>

          <h3>Liste des arrêts :</h3>

          <ul>
            {ligne.listeArrets.map((arret, index) => (
              <li key={index}>{arret}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default App;