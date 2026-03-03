"use client";
import React from "react";
import { Categorie } from "@/data/articles";

// Sidebar avec categories - composant reutilisable
// Permet de filtrer les articles par categorie
interface SidebarProps {
  categories: Categorie[];
  categorieActive: string;
  onSelectCategorie: (categorie: string) => void;
}

const BlogSidebar: React.FC<SidebarProps> = ({
  categories,
  categorieActive,
  onSelectCategorie,
}) => {
  return (
    <div className="space-y-6">
      {/* Bloc categories */}
      <div className="card bg-base-100 shadow-md">
        <div className="card-body">
          <h3 className="card-title text-lg">Categories</h3>
          <ul className="menu p-0 gap-1 mt-2">
            {/* Option "Toutes" pour afficher tous les articles */}
            <li>
              <button
                onClick={() => onSelectCategorie("Toutes")}
                className={categorieActive === "Toutes" ? "active font-semibold" : ""}
              >
                Toutes les categories
              </button>
            </li>
            {/* Mapping des categories disponibles */}
            {categories.map((cat) => (
              <li key={cat.nom}>
                <button
                  onClick={() => onSelectCategorie(cat.nom)}
                  className={`justify-between ${categorieActive === cat.nom ? "active font-semibold" : ""}`}
                >
                  {cat.nom}
                  <span className="badge badge-sm badge-ghost">{cat.nombre}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bloc informatif */}
      <div className="card bg-primary text-primary-content shadow-md">
        <div className="card-body">
          <h3 className="card-title text-lg">A propos de 2blog</h3>
          <p className="text-sm opacity-90">
            2blog est la plateforme de partage de connaissances de l'Institut
            International d'Ingenierie de l'Eau et de l'Environnement (2iE).
          </p>
          <p className="text-sm opacity-90">
            Etudiants, enseignants et chercheurs y partagent leurs travaux et
            leurs experiences.
          </p>
        </div>
      </div>
    </div>
  );
};

export default BlogSidebar;
