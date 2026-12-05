import { useContext, useState } from "react";
import StudentCard from "../components/StudentCard";
import StudentForm from "../components/StudentForm";
import { StudentContext } from "../context/StudentContext";
import slimImg from "../assets/licensed-image.webp";

function Etudiants() {
  const { etudiants, setEtudiants } = useContext(StudentContext);

  const [recherche, setRecherche] = useState("");
  const [etudiantAModifier, setEtudiantAModifier] = useState(null);
  const [afficheFormulaire, setAfficheFormulaire] = useState(false);

  function ajouterEtudiant(nouvelEtudiant) {
    const etudiantAvecId = {
      ...nouvelEtudiant,
      id: Date.now(),
      image: nouvelEtudiant.image || slimImg,
    };
    setEtudiants((prev) => [...prev, etudiantAvecId]);
    setAfficheFormulaire(false);
  }

  function enregistrerModification(etudiantModifie) {
    setEtudiants((prev) =>
      prev.map((e) =>
        e.id === etudiantModifie.id ? { ...e, ...etudiantModifie } : e
      )
    );
    setEtudiantAModifier(null);
    setAfficheFormulaire(false);
  }

  function supprimerEtudiant(id) {
    setEtudiants((prev) => prev.filter((e) => e.id !== id));
    if (etudiantAModifier?.id === id) {
      setEtudiantAModifier(null);
    }
  }

  function commencerModification(etudiant) {
    setEtudiantAModifier(etudiant);
    setAfficheFormulaire(true);
  }

  function mettreAJourPrenom(id, nouveauPrenom) {
    setEtudiants((prev) =>
      prev.map((e) => (e.id === id ? { ...e, prenom: nouveauPrenom } : e))
    );
  }

  const query = recherche.trim().toLowerCase();
  const etudiantsFiltres = etudiants.filter(
    (e) =>
      e.prenom.toLowerCase().includes(query) ||
      e.nom.toLowerCase().includes(query) ||
      e.filiere.toLowerCase().includes(query) ||
      e.groupe.toLowerCase().includes(query) ||
      e.ville.toLowerCase().includes(query)
  );

  return (
    <section className="etudiants-page container">
      <h1>Liste des étudiants</h1>

      <div style={{ textAlign: "center", margin: "20px" }}>
        <input
          type="text"
          placeholder="Rechercher par nom, filière, groupe, ville..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
          style={{ padding: "8px", width: "300px", maxWidth: "100%" }}
        />
        <button
          type="button"
          style={{ marginLeft: "10px", padding: "8px 14px" }}
          onClick={() => {
            setEtudiantAModifier(null);
            setAfficheFormulaire((prev) => !prev);
          }}
        >
          {afficheFormulaire ? "Fermer le formulaire" : "+ Ajouter un étudiant"}
        </button>
      </div>

      {afficheFormulaire && (
        <StudentForm
          key={etudiantAModifier ? etudiantAModifier.id : "nouveau"}
          onAjouter={ajouterEtudiant}
          etudiantAModifier={etudiantAModifier}
          onModifierEtudiant={enregistrerModification}
          onAnnulerModification={() => {
            setEtudiantAModifier(null);
            setAfficheFormulaire(false);
          }}
        />
      )}

      {etudiantsFiltres.length === 0 ? (
        <p style={{ textAlign: "center" }}>Aucun étudiant trouvé.</p>
      ) : (
        etudiantsFiltres.map((etudiant) => (
          <StudentCard
            key={etudiant.id}
            etudiant={etudiant}
            onDelete={supprimerEtudiant}
            onModifier={commencerModification}
            onUpdatePrenom={mettreAJourPrenom}
          />
        ))
      )}
    </section>
  );
}

export default Etudiants;