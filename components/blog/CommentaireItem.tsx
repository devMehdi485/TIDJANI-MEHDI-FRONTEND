import React from "react";
import Image from "next/image";
import { Commentaire } from "@/data/articles";

// Composant pour afficher un seul commentaire
// Utilise le composant DaisyUI chat
interface CommentaireItemProps {
  commentaire: Commentaire;
}

const CommentaireItem: React.FC<CommentaireItemProps> = ({ commentaire }) => {
  return (
    <div className="chat chat-start">
      <div className="chat-image avatar">
        <div className="w-10 rounded-full">
          <Image
            src={commentaire.avatar}
            alt={commentaire.auteur}
            width={40}
            height={40}
          />
        </div>
      </div>
      <div className="chat-header mb-1">
        <span className="font-medium">{commentaire.auteur}</span>
        <time className="text-xs opacity-50 ml-2">{commentaire.date}</time>
      </div>
      <div className="chat-bubble chat-bubble-ghost">{commentaire.contenu}</div>
    </div>
  );
};

export default CommentaireItem;
