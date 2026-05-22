import "./LigneBus.css";

function LigneBus({
  numero,
  depart,
  arrivee,
  arrets,
  estSelectionnee,
  onClick
}) {

  return (

    <div
      className={
        estSelectionnee
          ? "ligne-bus ligne-bus-active"
          : "ligne-bus"
      }

      onClick={onClick}
    >

      <div className="ligne-numero">
        {numero}
      </div>

      <div className="ligne-info">

        <h2 className="ligne-titre">
          {depart} → {arrivee}
        </h2>

        <p className="ligne-arrets">
          {arrets} arrêts
        </p>

      </div>

    </div>
  );
}

export default LigneBus;