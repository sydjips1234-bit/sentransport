from flask import Flask, jsonify, request
from flask_cors import CORS
import json

app = Flask(__name__)
CORS(app)

# Charger les données JSON
with open("lignes_ddd.json", "r", encoding="utf-8") as f:
    lignes = json.load(f)

# Route principale
@app.route("/")
def home():
    return jsonify({
        "message": "API DDD fonctionnelle"
    })

# Route pour toutes les lignes
@app.route("/lignes")
def get_lignes():
    return jsonify(lignes)

# Route pour une ligne spécifique
@app.route("/lignes/<int:id>")
def get_ligne(id):

    ligne = next((l for l in lignes if l["id"] == id), None)

    if ligne:
        return jsonify(ligne)

    return jsonify({
        "erreur": "Ligne introuvable"
    }), 404

# Route pour tous les arrêts sans doublons
@app.route("/arrets")
def get_arrets():

    tous_arrets = set()

    for ligne in lignes:
        for arret in ligne["listeArrets"]:
            tous_arrets.add(arret)

    return jsonify(list(tous_arrets))

# Route statistiques
@app.route("/stats")
def get_stats():

    total_lignes = len(lignes)

    total_arrets = sum(ligne["arrets"] for ligne in lignes)

    ligne_max = max(lignes, key=lambda l: l["arrets"])

    return jsonify({
        "total_lignes": total_lignes,
        "total_arrets": total_arrets,
        "ligne_plus_arrets": ligne_max["numero"]
    })

# Recherche de lignes
@app.route("/lignes/recherche")
def rechercher_lignes():

    q = request.args.get("q", "").lower()

    resultat = []

    for ligne in lignes:

        if (
            q in ligne["depart"].lower()
            or q in ligne["arrivee"].lower()
        ):
            resultat.append(ligne)

    return jsonify(resultat)

if __name__ == "__main__":
    app.run(debug=True)