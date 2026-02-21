import React from "react";
import L from "next/link";
const Seconnecter = () => {
    return (
        <div>
            <L href="/Connexion" className="btn bg-white text-black border-[#e5e5e5] inline-flex items-center gap-2 px-4 py-2 rounded border text-decoration-none">
                Se connecter
            </L>
        </div>
    );
}

export default Seconnecter;