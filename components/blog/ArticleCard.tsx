import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Article } from "@/data/articles";

// Carte d'article - composant reutilisable pour afficher un apercu d'article
// Utilise les composants DaisyUI : card, badge, button
interface ArticleCardProps {
  article: Article;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
  return (
    <div className="card bg-base-100 shadow-md hover:shadow-xl transition-shadow duration-300">
      {/* Image de couverture */}
      <figure className="relative h-48 overflow-hidden">
        <Image
          src={article.image}
          alt={article.titre}
          fill
          className="object-cover hover:scale-105 transition-transform duration-300"
        />
      </figure>

      <div className="card-body">
        {/* Badge de categorie */}
        <div className="flex items-center gap-2 mb-1">
          <span className="badge badge-primary badge-sm">{article.categorie}</span>
          <span className="text-xs text-base-content/60">{article.tempsLecture} de lecture</span>
        </div>

        {/* Titre de l'article */}
        <h2 className="card-title text-lg leading-tight">
          <Link href={`/article/${article.id}`} className="hover:text-primary transition-colors">
            {article.titre}
          </Link>
        </h2>

        {/* Extrait */}
        <p className="text-sm text-base-content/70 line-clamp-3">{article.extrait}</p>

        {/* Informations sur l'auteur et actions */}
        <div className="card-actions justify-between items-center mt-3">
          <div className="flex items-center gap-2">
            <div className="avatar">
              <div className="w-8 rounded-full">
                <Image
                  src={article.avatarAuteur}
                  alt={article.auteur}
                  width={32}
                  height={32}
                />
              </div>
            </div>
            <div>
              <p className="text-xs font-medium">{article.auteur}</p>
              <p className="text-xs text-base-content/50">{article.datePublication}</p>
            </div>
          </div>
          <Link href={`/article/${article.id}`} className="btn btn-primary btn-sm">
            Lire
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;
