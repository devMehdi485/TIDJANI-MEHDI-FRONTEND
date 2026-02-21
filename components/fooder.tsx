"use client";
import React from "react";
import Link from "next/link";
import Image2IE from "./image2IE";

const Fooder = () => {
  return (
    <footer className="bg-neutral text-neutral-content">
      <div className="footer sm:footer-horizontal p-10 max-w-7xl mx-auto">
        <aside>
          <Image2IE width={80} height={80} />
          <p className="max-w-xs mt-2">
            <span className="font-bold text-lg">2iE</span>
            <br />
            Institut International d&apos;Ingénierie de l&apos;Eau et de l&apos;Environnement
            <br />
            01 BP 594 Ouagadougou 01, Burkina Faso
          </p>
        </aside>
        <nav>
          <h6 className="footer-title">Navigation</h6>
          <Link href="/Home" className="link link-hover">Accueil</Link>
          <Link href="/A-propos" className="link link-hover">À propos</Link>
          <Link href="/Contacts" className="link link-hover">Contacts</Link>
          <Link href="/Bourse" className="link link-hover">Bourse</Link>
        </nav>
        <nav>
          <h6 className="footer-title">Formations</h6>
          <a className="link link-hover">Génie Civil</a>
          <a className="link link-hover">Génie Électrique</a>
          <a className="link link-hover">Génie Informatique</a>
          <a className="link link-hover">Hydraulique</a>
          <a className="link link-hover">Énergies Renouvelables</a>
        </nav>
        <nav>
          <h6 className="footer-title">Contact</h6>
          <a className="link link-hover">+226 25 49 28 00</a>
          <a href="mailto:info@2ie-edu.org" className="link link-hover">info@2ie-edu.org</a>
          <a className="link link-hover" href="https://www.2ie-edu.org" target="_blank" rel="noopener noreferrer">www.2ie-edu.org</a>
        </nav>
      </div>
      <div className="border-t border-neutral-content/20">
        <div className="footer footer-center p-4 max-w-7xl mx-auto">
          <p>© {new Date().getFullYear()} 2iE — Institut International d&apos;Ingénierie de l&apos;Eau et de l&apos;Environnement. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};
export default Fooder;