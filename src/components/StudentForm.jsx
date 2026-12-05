import { useState } from "react";

const emptyForm = {
  prenom: "",
  nom: "",
  email: "",
  telephone: "",
  filiere: "Génie Logiciel et Systèmes d'Information",
  anneeEtude: "2ème année",
  groupe: "",
  ville: "",
  image: "",
};

function StudentForm({
  onAjouter,
  etudiantAModifier,
  onModifierEtudiant,
  onAnnulerModification,
}) {
  const [form, setForm] = useState(
    etudiantAModifier ? { ...emptyForm, ...etudiantAModifier } : emptyForm
  );

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.prenom.trim() || !form.nom.trim()) return;

    if (etudiantAModifier) {
      onModifierEtudiant(form);
    } else {
      onAjouter(form);
      setForm(emptyForm);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="student-form">
      <h3>{etudiantAModifier ? "Modifier l'étudiant" : "Ajouter un étudiant"}</h3>

      <input
        name="prenom"
        placeholder="Prénom"
        value={form.prenom}
        onChange={handleChange}
        required
      />
      <input
        name="nom"
        placeholder="Nom"
        value={form.nom}
        onChange={handleChange}
        required
      />
      <input
        name="email"
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
      />
      <input
        name="telephone"
        placeholder="Téléphone"
        value={form.telephone}
        onChange={handleChange}
      />
      <input
        name="filiere"
        placeholder="Filière"
        value={form.filiere}
        onChange={handleChange}
      />
      <input
        name="anneeEtude"
        placeholder="Année d'étude"
        value={form.anneeEtude}
        onChange={handleChange}
      />
      <input
        name="groupe"
        placeholder="Groupe (ex: GLSI 2)"
        value={form.groupe}
        onChange={handleChange}
      />
      <input
        name="ville"
        placeholder="Ville"
        value={form.ville}
        onChange={handleChange}
      />

      <div>
        <button type="submit">
          {etudiantAModifier ? "Enregistrer" : "Ajouter"}
        </button>
        {(etudiantAModifier || onAnnulerModification) && (
          <button type="button" onClick={onAnnulerModification}>
            Annuler
          </button>
        )}
      </div>
    </form>
  );
}

export default StudentForm;