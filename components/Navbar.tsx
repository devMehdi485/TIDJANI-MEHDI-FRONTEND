"use client";
import React from "react";
import Link from "next/link";
import Navbouton from "./Navbouton";
import Image2IE from "./image2IE";

const Navbar = () => {
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="flex-1">
        <Link href="/">
          <Image2IE width={50} height={50} />
        </Link>
      </div>
      <div className="flex-none">
        <ul className="menu menu-horizontal px-1">
          <li><Link href="/Home">Home</Link></li>
          
          <li><Link href="/Contacts">Contacts</Link></li>
          <li><Link href="/A-propos">A propos</Link></li>
          
        </ul>
      </div>
    </div>
  );
}
export default Navbar;