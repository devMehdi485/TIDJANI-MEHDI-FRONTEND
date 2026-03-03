"use client";
import React, { useState } from "react";
import Link from "next/link";
import { categories } from "@/data/articles";

// Page de creation d'article (UI uniquement)
// Formulaire complet avec validation cote client et message de succes simule
const CreerArticle = () => {
  // State du formulaire controle
  const [formData, setFormData] = useState({
    titre: "",
    auteur: "",
    categorie: "",
    contenu: "",
  });

  // State pour les erreurs de validation
  const [erreurs, setErreurs] = useState<Record<string, string>>({});

  // State pour afficher le message de succes
  const [succesVisible, setSuccesVisible] = useState(false);

  // State pour afficher la modal de confirmation
  const [modalOuverte, setModalOuverte] = useState(false);

  // Gestion des changements dans les champs du formulaire
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    // Effacer l'erreur du champ modifie
    if (erreurs[name]) {
      setErreurs({
        ...erreurs,
        [name]: "",
      });
    }
  };

  // Validation cote client du formulaire
  const validerFormulaire = (): boolean => {
    const nouvellesErreurs: Record<string, string> = {};

    if (!formData.titre.trim()) {
      nouvellesErreurs.titre = "Le titre est obligatoire";
    } else if (formData.titre.trim().length < 10) {
      nouvellesErreurs.titre = "Le titre doit contenir au moins 10 caracteres";
    }

    if (!formData.auteur.trim()) {
      nouvellesErreurs.auteur = "Le nom de l'auteur est obligatoire";
    }

    if (!formData.categorie) {
      nouvellesErreurs.categorie = "Veuillez selectionner une categorie";
    }

    if (!formData.contenu.trim()) {
      nouvellesErreurs.contenu = "Le contenu est obligatoire";
    } else if (formData.contenu.trim().length < 50) {
      nouvellesErreurs.contenu =
        "Le contenu doit contenir au moins 50 caracteres";
    }

    setErreurs(nouvellesErreurs);
    return Object.keys(nouvellesErreurs).length === 0;
  };

  // Ouverture de la modal de confirmation
  const handlePrevisualiser = (e: React.FormEvent) => {
    e.preventDefault();
    if (validerFormulaire()) {
      setModalOuverte(true);
    }
  };

  // Soumission finale (simulation)
  const handlePublier = () => {
    setModalOuverte(false);
    setSuccesVisible(true);
    console.log("Article cree :", formData);

    // Reinitialiser le formulaire apres quelques secondes
    setTimeout(() => {
      setFormData({ titre: "", auteur: "", categorie: "", contenu: "" });
      setSuccesVisible(false);
    }, 4000);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      {/* Titre de la page */}
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold">Creer un article</h1>
        <p className="text-base-content/60 mt-2">
          Partagez vos connaissances et vos experiences avec la communaute 2iE
        </p>
      </div>

      {/* Alerte de succes */}
      {succesVisible && (
        <div className="alert alert-success mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <h3 className="font-bold">Article publie avec succes !</h3>
            <p className="text-sm">
              Votre article est maintenant visible sur le blog.
            </p>
          </div>
        </div>
      )}

      {/* Formulaire */}
      <form onSubmit={handlePrevisualiser}>
        <fieldset className="fieldset bg-base-100 border-primary rounded-2xl border-2 p-8 w-full shadow-xl">
          <legend className="fieldset-legend text-xl font-bold px-4">
            Nouvel article
          </legend>

          {/* Champ Titre */}
          <div className="form-control mb-4">
            <label className="label">
              <span className="label-text font-semibold">Titre de l'article</span>
            </label>
            <input
              type="text"
              name="titre"
              value={formData.titre}
              onChange={handleChange}
              className={`input input-bordered w-full ${erreurs.titre ? "input-error" : ""}`}
              placeholder="Ex: Les defis de l'eau en Afrique de l'Ouest"
            />
            {erreurs.titre && (
              <label className="label">
                <span className="label-text-alt text-error">{erreurs.titre}</span>
              </label>
            )}
          </div>

          {/* Champ Auteur */}
          <div className="form-control mb-4">
            <label className="label">
              <span className="label-text font-semibold">Auteur</span>
            </label>
            <input
              type="text"
              name="auteur"
              value={formData.auteur}
              onChange={handleChange}
              className={`input input-bordered w-full ${erreurs.auteur ? "input-error" : ""}`}
              placeholder="Votre nom complet"
            />
            {erreurs.auteur && (
              <label className="label">
                <span className="label-text-alt text-error">{erreurs.auteur}</span>
              </label>
            )}
          </div>

          {/* Champ Categorie */}
          <div className="form-control mb-4">
            <label className="label">
              <span className="label-text font-semibold">Categorie</span>
            </label>
            <select
              name="categorie"
              value={formData.categorie}
              onChange={handleChange}
              className={`select select-bordered w-full ${erreurs.categorie ? "select-error" : ""}`}
            >
              <option value="">Choisir une categorie</option>
              {categories.map((cat) => (
                <option key={cat.nom} value={cat.nom}>
                  {cat.nom}
                </option>
              ))}
            </select>
            {erreurs.categorie && (
              <label className="label">
                <span className="label-text-alt text-error">{erreurs.categorie}</span>
              </label>
            )}
          </div>

          {/* Champ Contenu */}
          <div className="form-control mb-6">
            <label className="label">
              <span className="label-text font-semibold">Contenu de l'article</span>
            </label>
            <textarea
              name="contenu"
              value={formData.contenu}
              onChange={handleChange}
              className={`textarea textarea-bordered w-full h-48 ${erreurs.contenu ? "textarea-error" : ""}`}
              placeholder="Redigez votre article ici..."
            />
            {erreurs.contenu && (
              <label className="label">
                <span className="label-text-alt text-error">{erreurs.contenu}</span>
              </label>
            )}
            <label className="label">
              <span className="label-text-alt text-base-content/50">
                {formData.contenu.length} caractere{formData.contenu.length > 1 ? "s" : ""}
              </span>
            </label>
          </div>

          {/* Boutons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button type="submit" className="btn btn-primary flex-1">
              Previsualiser et publier
            </button>
            <Link href="/" className="btn btn-outline flex-1 text-center">
              Annuler
            </Link>
          </div>
        </fieldset>
      </form>

      {/* Modal de confirmation */}
      {modalOuverte && (
        <dialog className="modal modal-open">
          <div className="modal-box max-w-2xl">
            <h3 className="font-bold text-lg mb-4">
              Previsualisation de l'article
            </h3>

            <div className="bg-base-200 rounded-xl p-6 space-y-3">
              <span className="badge badge-primary">{formData.categorie}</span>
              <h4 className="text-xl font-bold">{formData.titre}</h4>
              <p className="text-sm text-base-content/60">
                Par {formData.auteur}
              </p>
              <div className="divider my-2"></div>
              <p className="text-base-content/80 whitespace-pre-line">
                {formData.contenu.substring(0, 300)}
                {formData.contenu.length > 300 ? "..." : ""}
              </p>
            </div>

            <div className="modal-action">
              <button
                className="btn btn-ghost"
                onClick={() => setModalOuverte(false)}
              >
                Modifier
              </button>
              <button className="btn btn-primary" onClick={handlePublier}>
                Confirmer la publication
              </button>
            </div>
          </div>
          <form method="dialog" className="modal-backdrop">
            <button onClick={() => setModalOuverte(false)}>close</button>
          </form>
        </dialog>
      )}
    </div>
  );
};

export default CreerArticle;
