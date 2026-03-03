import React from "react";
import EntetePage from "@/components/entete";
import ContactCard, { Contact } from "@/components/ContactCard";
import ContactForm from "@/components/ContactForm";

// Page de contacts du 2iE
// Affiche les differents services et un formulaire de contact
const Contacts = () => {
  const contacts: Contact[] = [
    {
      id: "1",
      titre: "Rectorat",
      telephone: "+226 25 49 28 00",
      email: "rectorat@2ie-edu.org",
      description: "Pour toutes questions administratives generales",
    },
    {
      id: "2",
      titre: "Service de la Scolarite",
      telephone: "+226 25 49 28 01",
      email: "scolarite@2ie-edu.org",
      description: "Inscriptions, releves de notes, attestations",
    },
    {
      id: "3",
      titre: "Service des Bourses",
      telephone: "+226 25 49 28 02",
      email: "bourses@2ie-edu.org",
      description: "Informations sur les bourses et aides financieres",
    },
    {
      id: "4",
      titre: "Bibliotheque",
      telephone: "+226 25 49 28 03",
      email: "bibliotheque@2ie-edu.org",
      description: "Ressources documentaires et espaces d'etude",
    },
    {
      id: "5",
      titre: "Service de la Vie Etudiante",
      telephone: "+226 25 49 28 04",
      email: "vie-etudiante@2ie-edu.org",
      description: "Activites culturelles, sportives et associatives",
    },
    {
      id: "6",
      titre: "Service de l'Hebergement",
      telephone: "+226 25 49 28 05",
      email: "hebergement@2ie-edu.org",
      description: "Gestion des residences et logements etudiants",
    },
    {
      id: "7",
      titre: "Centre Medical",
      telephone: "+226 25 49 28 06",
      email: "medical@2ie-edu.org",
      description: "Consultations et urgences medicales",
    },
    {
      id: "8",
      titre: "Service Informatique",
      telephone: "+226 25 49 28 07",
      email: "informatique@2ie-edu.org",
      description: "Support technique et assistance informatique",
    },
    {
      id: "9",
      titre: "Relations Internationales",
      telephone: "+226 25 49 28 08",
      email: "international@2ie-edu.org",
      description: "Mobilite internationale et partenariats",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <EntetePage
        Titre="Contactez-nous"
        Titre2=""
        SousTitle="Nous sommes a votre ecoute"
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {contacts.map((contact) => (
          <ContactCard key={contact.id} contact={contact} />
        ))}
      </div>

      <ContactForm />

      <div className="text-center mt-8 p-6 bg-base-100 rounded-lg shadow-lg">
        <h3 className="text-xl font-bold mb-2">Adresse</h3>
        <p>01 BP 594 Ouagadougou 01</p>
        <p>Rue de la Science, Kamboinse</p>
        <p>Burkina Faso</p>
      </div>
    </div>
  );
};

export default Contacts;
