"use client";
import React, { useState } from "react";

// Formulaire d'ajout de commentaire (UI uniquement)
// Utilise un formulaire controle avec useState
interface FormulaireCommentaireProps {
  onAjouterCommentaire: (auteur: string, contenu: string) => void;
}

const FormulaireCommentaire: React.FC<FormulaireCommentaireProps> = ({
  onAjouterCommentaire,
}) => {
  const [auteur, setAuteur] = useState("");
  const [contenu, setContenu] = useState("");

  // Gestion de la soumission du formulaire
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (auteur.trim() && contenu.trim()) {
      onAjouterCommentaire(auteur, contenu);
      // Reinitialiser le formulaire apres soumission
      setAuteur("");
      setContenu("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h4 className="text-lg font-semibold">Laisser un commentaire</h4>

      {/* Champ nom de l'auteur */}
      <fieldset className="fieldset">
        <legend className="fieldset-legend">Votre nom</legend>
        <input
          type="text"
          className="input input-bordered w-full"
          placeholder="Entrez votre nom"
          value={auteur}
          onChange={(e) => setAuteur(e.target.value)}
          required
        />
      </fieldset>

      {/* Champ contenu du commentaire */}
      <fieldset className="fieldset">
        <legend className="fieldset-legend">Votre commentaire</legend>
        <textarea
          className="textarea textarea-bordered w-full h-24"
          placeholder="Partagez votre avis..."
          value={contenu}
          onChange={(e) => setContenu(e.target.value)}
          required
        />
      </fieldset>

      <button type="submit" className="btn btn-primary">
        Publier le commentaire
      </button>
    </form>
  );
};

export default FormulaireCommentaire;
