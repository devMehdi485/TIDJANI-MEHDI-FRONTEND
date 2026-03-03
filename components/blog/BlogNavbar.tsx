"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";

// Navbar du blog 2iE - composant reutilisable pour la navigation principale
const BlogNavbar = () => {
  return (
    <div className="navbar bg-base-100 shadow-md sticky top-0 z-50">
      {/* Section gauche : logo et nom du blog */}
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </div>
          <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow">
            <li><Link href="/">Accueil</Link></li>
            <li><Link href="/creer">Creer un article</Link></li>
            <li><Link href="/a-propos">A propos</Link></li>
            <li><Link href="/contacts">Contacts</Link></li>
          </ul>
        </div>
        <Link href="/" className="flex items-center gap-2">
          <Image src="/2ie.jpg" alt="Logo 2iE" width={40} height={40} className="rounded" />
          <span className="text-xl font-bold text-primary">2blog</span>
        </Link>
      </div>

      {/* Section centrale : liens de navigation (visible sur grand ecran) */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-1">
          <li><Link href="/" className="font-medium">Accueil</Link></li>
          <li><Link href="/creer" className="font-medium">Creer un article</Link></li>
          <li><Link href="/a-propos" className="font-medium">A propos</Link></li>
          <li><Link href="/contacts" className="font-medium">Contacts</Link></li>
        </ul>
      </div>

      {/* Section droite : bouton de recherche et theme */}
      <div className="navbar-end gap-2">
        <Link href="/creer" className="btn btn-primary btn-sm">
          Nouveau
        </Link>
      </div>
    </div>
  );
};

export default BlogNavbar;
