"use client";
import React, { useState, useEffect } from "react";
import BlogHero from "@/components/blog/BlogHero";
import ArticleCard from "@/components/blog/ArticleCard";
import BlogSidebar from "@/components/blog/BlogSidebar";
import { articles, categories, Article } from "@/data/articles";

// Page d'accueil du blog 2iE
// Utilise useState pour le filtre de categories et useEffect pour mettre a jour les articles
const BlogAccueil = () => {
  const [categorieActive, setCategorieActive] = useState("Toutes");
  const [articlesFiltres, setArticlesFiltres] = useState<Article[]>(articles);

  // useEffect : met a jour la liste filtree quand la categorie change
  useEffect(() => {
    if (categorieActive === "Toutes") {
      setArticlesFiltres(articles);
    } else {
      const resultats = articles.filter(
        (article) => article.categorie === categorieActive
      );
      setArticlesFiltres(resultats);
    }
  }, [categorieActive]);

  const handleSelectCategorie = (categorie: string) => {
    setCategorieActive(categorie);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Section Hero */}
      <BlogHero
        titre="Bienvenue sur 2blog"
        sousTitre="Le blog de l'Institut International d'Ingenierie de l'Eau et de l'Environnement. Decouvrez les travaux, recherches et actualites du 2iE."
      />

      {/* Contenu principal : articles + sidebar */}
      <div id="articles" className="mt-12 flex flex-col lg:flex-row gap-8">
        {/* Liste des articles */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">
              {categorieActive === "Toutes"
                ? "Tous les articles"
                : categorieActive}
            </h2>
            <span className="badge badge-outline">
              {articlesFiltres.length} article{articlesFiltres.length > 1 ? "s" : ""}
            </span>
          </div>

          {articlesFiltres.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-6">
              {articlesFiltres.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <div className="alert alert-info">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Aucun article trouve dans cette categorie.</span>
            </div>
          )}
        </div>

        {/* Sidebar avec categories */}
        <div className="w-full lg:w-80 shrink-0">
          <BlogSidebar
            categories={categories}
            categorieActive={categorieActive}
            onSelectCategorie={handleSelectCategorie}
          />
        </div>
      </div>
    </div>
  );
};

export default BlogAccueil;