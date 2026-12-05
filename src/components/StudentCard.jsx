import { Link } from "react-router-dom";

function StudentCard({ etudiant, onDelete, onModifier, onUpdatePrenom }) {
  return (
    <div className="student-card">
      <img
        src={etudiant.image}
        alt={`${etudiant.prenom} ${etudiant.nom}`}
        width="80"
      />
      <div>
        <h3>
          <Link to={`/etudiants/${etudiant.id}`}>
            {etudiant.prenom} {etudiant.nom}
          </Link>
        </h3>
        <p>{etudiant.filiere} — {etudiant.groupe}</p>
        <p>{etudiant.ville} • {etudiant.email}</p>
      </div>
      <div className="actions">
        <button type="button" onClick={() => onModifier(etudiant)}>
          Modifier
        </button>
        <button
          type="button"
          onClick={() => {
            const nouveau = prompt("Nouveau prénom :", etudiant.prenom);
            if (nouveau && nouveau.trim()) {
              onUpdatePrenom(etudiant.id, nouveau.trim());
            }
          }}
        >
          Renommer
        </button>
        <button type="button" onClick={() => onDelete(etudiant.id)}>
          Supprimer
        </button>
      </div>
    </div>
  );
}

export default StudentCard;