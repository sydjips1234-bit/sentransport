import "./DetailLigne.css";

function DetailLigne({ ligne }) {

  return (

    <div className="detail-ligne">

      <h2>
        Ligne {ligne.numero}
      </h2>

      <p>
        <strong>Départ :</strong>
        {" "}
        {ligne.depart}
      </p>

      <p>
        <strong>Arrivée :</strong>
        {" "}
        {ligne.arrivee}
      </p>

      <h3>
        Liste des arrêts
      </h3>

      <ul>

        {ligne.listeArrets.map(
          (arret, index) => (

            <li key={index}>
              {arret}
            </li>

          )
        )}

      </ul>

    </div>
  );
}

export default DetailLigne;