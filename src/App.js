import { useState, useEffect } from "react";
import "./App.css";

import Header from "./Header";
import Recherche from "./Recherche";
import LigneBus from "./LigneBus";
import DetailLigne from "./DetailLigne";
import Footer from "./Footer";
import Carte from "./Carte";

function App() {

  const [lignes, setLignes] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  const [recherche, setRecherche] = useState("");
  const [ligneSelectionnee, setLigneSelectionnee]
    = useState(null);

  // Fonction de chargement
  function chargerLignes() {

    setChargement(true);

    fetch("http://localhost:5000/lignes")

      .then((response) => {

        if (!response.ok) {

          throw new Error(
            "Erreur serveur : " + response.status
          );

        }

        return response.json();

      })

      .then((data) => {

        setLignes(data);
        setChargement(false);

      })

      .catch((error) => {

        setErreur(error.message);
        setChargement(false);

      });
  }

  // Charger les données au démarrage
  useEffect(() => {

    chargerLignes();

  }, []);

  // Filtrage recherche
  const lignesFiltrees = lignes.filter((ligne) =>

    ligne.depart.toLowerCase().includes(
      recherche.toLowerCase()
    )

    ||

    ligne.arrivee.toLowerCase().includes(
      recherche.toLowerCase()
    )

    ||

    ligne.numero.includes(recherche)

  );

  // Sélection d’une ligne
  function handleClickLigne(ligne) {

    if (
      ligneSelectionnee &&
      ligneSelectionnee.id === ligne.id
    ) {

      setLigneSelectionnee(null);

    } else {

      setLigneSelectionnee(ligne);

    }
  }

  // Chargement
  if (chargement) {

    return (

      <div className="App">

        <Header />

        <main className="contenu">

          <p className="message-chargement">
            Chargement des lignes...
          </p>

        </main>

      </div>
    );
  }

  // Erreur
  if (erreur) {

    return (

      <div className="App">

        <Header />

        <main className="contenu">

          <div className="message-erreur">

            <p>
              Impossible de charger les lignes.
            </p>

            <p className="erreur-detail">
              {erreur}
            </p>

            <p>
              Vérifiez que Flask est lancé.
            </p>

          </div>

        </main>

      </div>
    );
  }

  return (

    <div className="App">

      <Header />

      <main className="contenu">

        <Recherche
          valeur={recherche}
          onChange={setRecherche}
        />

        <button
          className="btn-recharger"
          onClick={chargerLignes}
        >
          Recharger les données
        </button>

        <p className="resultat-recherche">

          {lignesFiltrees.length} ligne

          {lignesFiltrees.length > 1 ? "s" : ""}

          {" "}trouvée

          {lignesFiltrees.length > 1 ? "s" : ""}

        </p>

        {lignesFiltrees.map((ligne) => (

          <LigneBus
            key={ligne.id}

            numero={ligne.numero}
            depart={ligne.depart}
            arrivee={ligne.arrivee}
            arrets={ligne.arrets}

            estSelectionnee={
              ligneSelectionnee &&
              ligneSelectionnee.id === ligne.id
            }

            onClick={() =>
              handleClickLigne(ligne)
            }
          />

        ))}

        {ligneSelectionnee && (

          <DetailLigne
            ligne={ligneSelectionnee}
          />

        )}
        <Carte />

      </main>

      <Footer />

    </div>
  );
}

export default App;