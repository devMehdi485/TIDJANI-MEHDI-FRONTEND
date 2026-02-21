"use client";
import React from "react";
import L from "next/link";

const inscription = () => {
    return (
        <div>
            <L href="/Inscription" className="btn bg-black text-white border-black">
  S'inscrire
</L>
        </div>
    );
}

export default inscription;