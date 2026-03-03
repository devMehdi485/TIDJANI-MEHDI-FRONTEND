import React from "react";
import Link from "next/link";

// Section Hero de la page d'accueil du blog
// Affiche un titre accrocheur et un appel a l'action
interface BlogHeroProps {
  titre: string;
  sousTitre: string;
}

const BlogHero: React.FC<BlogHeroProps> = ({ titre, sousTitre }) => {
  return (
    <div
      className="hero min-h-[400px] rounded-2xl overflow-hidden"
      style={{
        backgroundImage: "url(/images/blog/hero-2ie.jpg)",
      }}
    >
      <div className="hero-overlay bg-opacity-60 bg-base-300/70"></div>
      <div className="hero-content text-center text-neutral-content">
        <div className="max-w-2xl">
          <h1 className="mb-5 text-4xl md:text-5xl font-bold">{titre}</h1>
          <p className="mb-5 text-lg md:text-xl opacity-90">{sousTitre}</p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link href="/creer" className="btn btn-primary">
              Creer un article
            </Link>
            <a href="#articles" className="btn btn-outline btn-ghost">
              Decouvrir les articles
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogHero;
