import React from "react";
import EntetePage from "@/components/entete";
import InfoCard from "@/components/InfoCard";
import FormationDomain, { Domain } from "@/components/FormationDomain";
import TimelineEvent, { HistoryEvent } from "@/components/TimelineEvent";
import FAQItem, { FAQ } from "@/components/FAQItem";

// Page A propos du 2iE
// Reutilise les composants existants : InfoCard, FormationDomain, TimelineEvent, FAQItem
const APropos = () => {
  const domains: Domain[] = [
    {
      name: "Genie Civil et Hydraulique",
      description:
        "Conception et gestion des infrastructures hydrauliques, routes, batiments et ouvrages d'art.",
      color: "primary",
    },
    {
      name: "Eau et Assainissement",
      description:
        "Gestion des ressources en eau, traitement des eaux usees et acces a l'eau potable.",
      color: "secondary",
    },
    {
      name: "Energies Renouvelables",
      description:
        "Solaire, eolien, biomasse et efficacite energetique pour un developpement durable.",
      color: "accent",
    },
    {
      name: "Environnement et Developpement Durable",
      description:
        "Gestion environnementale, changement climatique et developpement durable.",
      color: "info",
    },
    {
      name: "Genie Electrique et Automatisme",
      description:
        "Systemes electriques, automatisation industrielle et technologies de l'information.",
      color: "success",
    },
    {
      name: "Mines et Geologie",
      description:
        "Exploration miniere, geologie appliquee et gestion des ressources minerales.",
      color: "warning",
    },
  ];

  const historyEvents: HistoryEvent[] = [
    {
      year: "1968",
      title: "Creation de l'EIER",
      description:
        "Fondation de l'Ecole Inter-Etats d'Ingenieurs de l'Equipement Rural a Ouagadougou, dans le cadre de la cooperation entre pays africains francophones.",
      position: "start",
    },
    {
      year: "2006",
      title: "Transformation en 2iE",
      description:
        "L'EIER devient le 2iE (Institut International d'Ingenierie de l'Eau et de l'Environnement), elargissant son offre de formation et renfor cant sa dimension internationale.",
      position: "end",
    },
    {
      year: "2012",
      title: "Accreditation CTI",
      description:
        "Le 2iE obtient l'accreditation de la Commission des Titres d'Ingenieur francaise, reconnaissance majeure de la qualite de ses formations.",
      position: "start",
    },
    {
      year: "2015",
      title: "Centre d'Excellence",
      description:
        "Le 2iE est labellise Centre d'Excellence par la Banque Mondiale pour son leadership en formation et recherche dans le domaine de l'acces a l'electricite.",
      position: "end",
    },
    {
      year: "2020-2026",
      title: "Expansion continue",
      description:
        "Developpement de nouveaux programmes, renforcement des infrastructures de recherche et expansion du reseau de partenariats internationaux.",
      position: "start",
    },
  ];

  const faqs: FAQ[] = [
    {
      id: "1",
      question: "Comment s'inscrire au 2iE ?",
      answer:
        "Les inscriptions se font en ligne sur notre plateforme. Vous devez creer un compte, remplir le formulaire d'inscription et soumettre les documents requis (diplomes, certificats, lettre de motivation).",
    },
    {
      id: "2",
      question: "Quelles sont les conditions d'admission ?",
      answer:
        "Pour la Licence : Baccalaureat scientifique ou technique. Pour le Master : Licence ou diplome d'ingenieur dans un domaine pertinent. Pour le Doctorat : Master avec mention et projet de recherche valide.",
    },
    {
      id: "3",
      question: "Des bourses sont-elles disponibles ?",
      answer:
        "Oui, le 2iE propose plusieurs programmes de bourses et facilites de paiement. Consultez les informations sur les criteres d'eligibilite et les modalites de candidature.",
    },
    {
      id: "4",
      question: "Le 2iE accepte-t-il les etudiants internationaux ?",
      answer:
        "Absolument ! Le 2iE est une institution panafricaine qui accueille des etudiants de plus de 25 pays africains et d'autres continents.",
    },
    {
      id: "5",
      question: "Ou se trouve le campus ?",
      answer:
        "Le campus principal du 2iE est situe a Ouagadougou, capitale du Burkina Faso. Il dispose d'infrastructures modernes incluant residences, bibliotheque, laboratoires et installations sportives.",
    },
    {
      id: "6",
      question: "Les diplomes du 2iE sont-ils reconnus internationalement ?",
      answer:
        "Oui, nos diplomes beneficient de plusieurs accreditations internationales dont la CTI (France) et sont reconnus dans le systeme LMD.",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <EntetePage
        Titre="A propos du"
        Titre2="2iE"
        SousTitle="Institut International d'Ingenierie de l'Eau et de l'Environnement"
      />

      <div className="space-y-6 mt-8">
        <InfoCard title="Presentation generale">
          <p className="text-base-content/80">
            Le 2iE, Institut International d'Ingenierie de l'Eau et de
            l'Environnement, est un etablissement d'enseignement superieur et de
            recherche panafricain cree en 1968. Base a Ouagadougou au Burkina
            Faso, le 2iE est reconnu internationalement pour son excellence dans
            les domaines de l'ingenierie, de l'eau, de l'environnement et du
            developpement durable.
          </p>
          <p className="text-base-content/80">
            L'institut forme des ingenieurs et des cadres de haut niveau
            capables de repondre aux defis de developpement de l'Afrique et du
            monde. Avec plus de 50 ans d'experience, le 2iE s'est impose comme
            un acteur majeur de la formation scientifique et technique en Afrique
            francophone.
          </p>
        </InfoCard>

        <InfoCard title="Mission et vision">
          <div className="space-y-4">
            <div>
              <h3 className="font-bold text-lg mb-2">Notre mission</h3>
              <p className="text-base-content/80">
                Former des ingenieurs et des chercheurs de haut niveau, capables
                de contribuer au developpement durable de l'Afrique par
                l'innovation et l'excellence academique dans les domaines de
                l'eau, de l'energie, de l'environnement et des infrastructures.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-2">Notre vision</h3>
              <p className="text-base-content/80">
                Etre l'institution de reference en Afrique pour la formation
                d'ingenieurs et de leaders capables de relever les defis du
                developpement durable.
              </p>
            </div>
          </div>
        </InfoCard>

        <InfoCard title="Domaines de formation">
          <div className="grid md:grid-cols-2 gap-4 mt-4">
            {domains.map((domain, index) => (
              <FormationDomain key={index} domain={domain} />
            ))}
          </div>
        </InfoCard>

        <InfoCard title="Niveaux d'etudes">
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>Diplome</th>
                  <th>Niveau</th>
                  <th>Duree</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-bold">Licence</td>
                  <td>BAC+3</td>
                  <td>3 ans</td>
                </tr>
                <tr>
                  <td className="font-bold">Ingenieur de conception</td>
                  <td>BAC+5</td>
                  <td>5 ans</td>
                </tr>
                <tr>
                  <td className="font-bold">Master</td>
                  <td>BAC+5</td>
                  <td>2 ans apres licence</td>
                </tr>
                <tr>
                  <td className="font-bold">Doctorat</td>
                  <td>BAC+8</td>
                  <td>3 ans apres master</td>
                </tr>
              </tbody>
            </table>
          </div>
        </InfoCard>

        <InfoCard title="Historique du 2iE">
          <ul className="timeline timeline-snap-icon max-md:timeline-compact timeline-vertical mt-4">
            {historyEvents.map((event, index) => (
              <TimelineEvent
                key={index}
                event={event}
                showTopHr={index > 0}
                showBottomHr={index < historyEvents.length - 1}
              />
            ))}
          </ul>
        </InfoCard>

        <InfoCard title="Recherche et innovation">
          <p className="text-base-content/80 mb-4">
            Le 2iE dispose de plusieurs laboratoires de recherche reconnus
            internationalement :
          </p>
          <ul className="list-disc list-inside space-y-2 text-base-content/80">
            <li>
              Laboratoire Eau, Depollution, Ecosystemes et Sante (LEDES)
            </li>
            <li>
              Laboratoire Energies Renouvelables et Efficacite Energetique
              (LEREE)
            </li>
            <li>Laboratoire de Mecanique et des Materiaux (L2M)</li>
            <li>
              Laboratoire d'Hydraulique et de Modelisation Environnementale
              (LEHME)
            </li>
            <li>
              Centre d'Excellence Regional pour l'Acces a l'Electricite
              (CERAEE)
            </li>
          </ul>
        </InfoCard>

        <InfoCard title="Vie etudiante">
          <p className="text-base-content/80">
            Le campus du 2iE offre un cadre de vie moderne et confortable :
          </p>
          <ul className="list-disc list-inside space-y-2 text-base-content/80 mt-4">
            <li>Residences universitaires modernes et securisees</li>
            <li>Bibliotheque equipee et centre de documentation</li>
            <li>Laboratoires informatiques et salles de travail</li>
            <li>Installations sportives (football, basketball, volleyball)</li>
            <li>Restaurant universitaire et cafeteria</li>
            <li>Associations etudiantes et clubs</li>
            <li>Centre medical sur le campus</li>
            <li>Espace de coworking et incubateur d'entreprises</li>
          </ul>
        </InfoCard>

        <InfoCard title="Questions frequentes">
          <div className="join join-vertical bg-base-100">
            {faqs.map((faq, index) => (
              <FAQItem key={faq.id} faq={faq} isFirst={index === 0} />
            ))}
          </div>
        </InfoCard>

        <InfoCard title="Informations pratiques">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-bold mb-2">Adresse</h3>
              <p className="text-base-content/80">
                Rue de la Science
                <br />
                01 BP 594 Ouagadougou 01
                <br />
                Burkina Faso
              </p>
            </div>
            <div>
              <h3 className="font-bold mb-2">Contact</h3>
              <p className="text-base-content/80">
                Tel : +226 25 49 28 00
                <br />
                Email : 2ie@2ie-edu.org
                <br />
                Site web : www.2ie-edu.org
              </p>
            </div>
          </div>
        </InfoCard>
      </div>
    </div>
  );
};

export default APropos;
