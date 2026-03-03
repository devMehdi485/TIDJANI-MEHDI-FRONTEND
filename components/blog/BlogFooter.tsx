import React from "react";
import Link from "next/link";

// Footer du blog 2iE - composant reutilisable
// Utilise le composant DaisyUI footer
const BlogFooter = () => {
  return (
    <footer className="footer footer-center bg-base-200 text-base-content p-10 mt-12">
      <nav className="grid grid-flow-col gap-4">
        <Link href="/" className="link link-hover">
          Accueil
        </Link>
        <Link href="/a-propos" className="link link-hover">
          A propos
        </Link>
        <Link href="/contacts" className="link link-hover">
          Contacts
        </Link>
        <Link href="/creer" className="link link-hover">
          Creer un article
        </Link>
      </nav>
      <aside>
        <p className="font-semibold text-lg">
          2blog - Institut International d'Ingenierie de l'Eau et de l'Environnement
        </p>
        <p>Copyright 2025-2026 - Tous droits reserves - 2iE Ouagadougou, Burkina Faso</p>
      </aside>
    </footer>
  );
};

export default BlogFooter;
