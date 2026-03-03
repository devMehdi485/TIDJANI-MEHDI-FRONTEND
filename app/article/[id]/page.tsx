"use client";
import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { articles, commentaires, Commentaire } from "@/data/articles";
import CommentaireItem from "@/components/blog/CommentaireItem";
import FormulaireCommentaire from "@/components/blog/FormulaireCommentaire";

// Page detail d'un article
// Affiche le contenu complet avec image de couverture, auteur et commentaires
const ArticleDetail = () => {
  const params = useParams();
  const articleId = Number(params.id);

  // Rechercher l'article correspondant dans les donnees simulees
  const article = articles.find((a) => a.id === articleId);

  // State pour les commentaires de cet article
  const [listeCommentaires, setListeCommentaires] = useState<Commentaire[]>([]);

  // State pour afficher une alerte apres ajout de commentaire
  const [alerteVisible, setAlerteVisible] = useState(false);

  // Charger les commentaires de l'article au montage du composant
  useEffect(() => {
    const commentairesArticle = commentaires.filter(
      (c) => c.articleId === articleId
    );
    setListeCommentaires(commentairesArticle);
  }, [articleId]);

  // Ajouter un commentaire (simulation locale)
  const handleAjouterCommentaire = (auteur: string, contenu: string) => {
    const nouveauCommentaire: Commentaire = {
      id: Date.now(),
      articleId: articleId,
      auteur: auteur,
      avatar: "/images/blog/avatar-student2.jpg",
      contenu: contenu,
      date: "Aujourd'hui",
    };
    setListeCommentaires([...listeCommentaires, nouveauCommentaire]);
    setAlerteVisible(true);
    setTimeout(() => setAlerteVisible(false), 3000);
  };

  // Article introuvable
  if (!article) {
    return (
      <div className="container mx-auto px-4 py-16 max-w-4xl text-center">
        <div className="alert alert-error max-w-md mx-auto">
          <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Article introuvable.</span>
        </div>
        <Link href="/" className="btn btn-primary mt-6">
          Retour a l'accueil
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Fil d'Ariane */}
      <div className="breadcrumbs text-sm mb-6">
        <ul>
          <li><Link href="/">2blog</Link></li>
          <li><Link href="/">{article.categorie}</Link></li>
          <li className="text-base-content/60">{article.titre.substring(0, 40)}...</li>
        </ul>
      </div>

      {/* Image de couverture */}
      <figure className="relative w-full h-64 md:h-96 rounded-2xl overflow-hidden mb-8">
        <Image
          src={article.image}
          alt={article.titre}
          fill
          className="object-cover"
          priority
        />
      </figure>

      {/* En-tete de l'article */}
      <div className="mb-8">
        <span className="badge badge-primary mb-3">{article.categorie}</span>
        <h1 className="text-3xl md:text-4xl font-bold mb-4">{article.titre}</h1>

        {/* Informations auteur */}
        <div className="flex items-center gap-4 border-b border-base-300 pb-6">
          <div className="avatar">
            <div className="w-12 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
              <Image
                src={article.avatarAuteur}
                alt={article.auteur}
                width={48}
                height={48}
              />
            </div>
          </div>
          <div>
            <p className="font-semibold">{article.auteur}</p>
            <p className="text-sm text-base-content/60">
              Publie le {article.datePublication} - {article.tempsLecture} de lecture
            </p>
          </div>
        </div>
      </div>

      {/* Contenu de l'article */}
      <article className="prose prose-lg max-w-none mb-12">
        {article.contenu.split("\n\n").map((paragraphe, index) => (
          <p key={index}>{paragraphe}</p>
        ))}
      </article>

      {/* Separateur */}
      <div className="divider">Commentaires</div>

      {/* Alerte de succes */}
      {alerteVisible && (
        <div className="alert alert-success mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Votre commentaire a ete publie avec succes !</span>
        </div>
      )}

      {/* Section commentaires */}
      <section className="mb-8">
        <h3 className="text-xl font-bold mb-4">
          {listeCommentaires.length} commentaire{listeCommentaires.length > 1 ? "s" : ""}
        </h3>

        {listeCommentaires.length > 0 ? (
          <div className="space-y-2">
            {listeCommentaires.map((commentaire) => (
              <CommentaireItem key={commentaire.id} commentaire={commentaire} />
            ))}
          </div>
        ) : (
          <p className="text-base-content/60 italic">
            Aucun commentaire pour le moment. Soyez le premier a reagir !
          </p>
        )}
      </section>

      {/* Formulaire de commentaire */}
      <div className="card bg-base-100 shadow-md p-6">
        <FormulaireCommentaire onAjouterCommentaire={handleAjouterCommentaire} />
      </div>

      {/* Bouton retour */}
      <div className="mt-8 text-center">
        <Link href="/" className="btn btn-outline">
          Retour aux articles
        </Link>
      </div>
    </div>
  );
};

export default ArticleDetail;
