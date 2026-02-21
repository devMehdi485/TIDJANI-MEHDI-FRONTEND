import React from "react";
import EntetePage from "@/components/entete";
import InfoCard from "@/components/InfoCard";
import FormationDomain, { Domain } from "@/components/FormationDomain";
import TimelineEvent, { HistoryEvent } from "@/components/TimelineEvent";
import FAQItem, { FAQ } from "@/components/FAQItem";

const App = () => {
  const domains: Domain[] = [
    {
      name: 'Génie Civil et Hydraulique',
      description: 'Conception et gestion des infrastructures hydrauliques, routes, bâtiments et ouvrages d\'art.',
      color: 'primary'
    },
    {
      name: 'Eau et Assainissement',
      description: 'Gestion des ressources en eau, traitement des eaux usées et accès à l\'eau potable.',
      color: 'secondary'
    },
    {
      name: 'Énergies Renouvelables',
      description: 'Solaire, éolien, biomasse et efficacité énergétique pour un développement durable.',
      color: 'accent'
    },
    {
      name: 'Environnement et Développement Durable',
      description: 'Gestion environnementale, changement climatique et développement durable.',
      color: 'info'
    },
    {
      name: 'Génie Électrique et Automatisme',
      description: 'Systèmes électriques, automatisation industrielle et technologies de l\'information.',
      color: 'success'
    },
    {
      name: 'Mines et Géologie',
      description: 'Exploration minière, géologie appliquée et gestion des ressources minérales.',
      color: 'warning'
    }
  ];

  const historyEvents: HistoryEvent[] = [
    {
      year: '1968',
      title: 'Création de l\'EIER',
      description: 'Fondation de l\'École Inter-États d\'Ingénieurs de l\'Équipement Rural à Ouagadougou, dans le cadre de la coopération entre pays africains francophones pour former des ingénieurs spécialisés dans le développement rural et les infrastructures.',
      position: 'start'
    },
    {
      year: '2006',
      title: 'Transformation en 2iE',
      description: 'L\'EIER devient le 2iE (Institut International d\'Ingénierie de l\'Eau et de l\'Environnement), élargissant son offre de formation et renforçant sa dimension internationale avec de nouveaux programmes et partenariats.',
      position: 'end'
    },
    {
      year: '2012',
      title: 'Accréditation CTI',
      description: 'Le 2iE obtient l\'accréditation de la Commission des Titres d\'Ingénieur française, reconnaissance majeure de la qualité de ses formations d\'ingénieurs au niveau international.',
      position: 'start'
    },
    {
      year: '2015',
      title: 'Centre d\'Excellence',
      description: 'Le 2iE est labellisé Centre d\'Excellence par la Banque Mondiale pour son leadership en formation et recherche dans le domaine de l\'accès à l\'électricité en Afrique subsaharienne.',
      position: 'end'
    },
    {
      year: '2020-2026',
      title: 'Expansion continue',
      description: 'Développement de nouveaux programmes, renforcement des infrastructures de recherche et expansion du réseau de partenariats internationaux pour former les leaders africains de demain.',
      position: 'start'
    }
  ];

  const faqs: FAQ[] = [
    {
      id: '1',
      question: 'Comment s\'inscrire au 2iE ?',
      answer: 'Les inscriptions se font en ligne sur notre plateforme. Vous devez créer un compte, remplir le formulaire d\'inscription et soumettre les documents requis (diplômes, certificats, lettre de motivation). Les admissions se font sur dossier et parfois sur concours selon les filières.'
    },
    {
      id: '2',
      question: 'Quelles sont les conditions d\'admission ?',
      answer: 'Pour la Licence : Baccalauréat scientifique ou technique. Pour le Master : Licence ou diplôme d\'ingénieur dans un domaine pertinent. Pour le Doctorat : Master avec mention et projet de recherche validé.'
    },
    {
      id: '3',
      question: 'Des bourses sont-elles disponibles ?',
      answer: 'Oui, le 2iE propose plusieurs programmes de bourses et facilités de paiement. Consultez la page Bourse pour plus d\'informations sur les critères d\'éligibilité et les modalités de candidature.'
    },
    {
      id: '4',
      question: 'Le 2iE accepte-t-il les étudiants internationaux ?',
      answer: 'Absolument ! Le 2iE est une institution panafricaine qui accueille des étudiants de plus de 25 pays africains et d\'autres continents. Nous valorisons la diversité et l\'échange interculturel.'
    },
    {
      id: '5',
      question: 'Où se trouve le campus ?',
      answer: 'Le campus principal du 2iE est situé à Ouagadougou, capitale du Burkina Faso. Il dispose d\'infrastructures modernes incluant résidences, bibliothèque, laboratoires et installations sportives.'
    },
    {
      id: '6',
      question: 'Les diplômes du 2iE sont-ils reconnus internationalement ?',
      answer: 'Oui, nos diplômes bénéficient de plusieurs accréditations internationales dont la CTI (France) et sont reconnus dans le système LMD. Nos ingénieurs travaillent dans le monde entier.'
    }
  ];

  return (
    <div className="min-h-screen bg-base-200 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <EntetePage 
          Titre="À propos du"
          Titre2="2iE"
          SousTitle="Institut International d'Ingénierie de l'Eau et de l'Environnement"
        />

        <div className="space-y-6 mt-8">
          
          <InfoCard title="Présentation générale">
            <p className="text-base-content/80">
              Le 2iE, Institut International d'Ingénierie de l'Eau et de l'Environnement, est un établissement d'enseignement supérieur et de recherche panafricain créé en 1968. Basé à Ouagadougou au Burkina Faso, le 2iE est reconnu internationalement pour son excellence dans les domaines de l'ingénierie, de l'eau, de l'environnement et du développement durable.
            </p>
            <p className="text-base-content/80">
              L'institut forme des ingénieurs et des cadres de haut niveau capables de répondre aux défis de développement de l'Afrique et du monde. Avec plus de 50 ans d'expérience, le 2iE s'est imposé comme un acteur majeur de la formation scientifique et technique en Afrique francophone.
            </p>
          </InfoCard>

          <InfoCard title="Mission et vision">
            <div className="space-y-4">
              <div>
                <h3 className="font-bold text-lg mb-2">Notre mission</h3>
                <p className="text-base-content/80">
                  Former des ingénieurs et des chercheurs de haut niveau, capables de contribuer au développement durable de l'Afrique par l'innovation et l'excellence académique dans les domaines de l'eau, de l'énergie, de l'environnement et des infrastructures.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">Notre vision</h3>
                <p className="text-base-content/80">
                  Être l'institution de référence en Afrique pour la formation d'ingénieurs et de leaders capables de relever les défis du développement durable, en mettant l'accent sur l'innovation, la recherche appliquée et le transfert de technologie.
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

          <InfoCard title="Niveaux d'études">
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr>
                    <th>Diplôme</th>
                    <th>Niveau</th>
                    <th>Durée</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="font-bold">Licence</td>
                    <td>BAC+3</td>
                    <td>3 ans</td>
                  </tr>
                  <tr>
                    <td className="font-bold">Ingénieur de conception</td>
                    <td>BAC+5</td>
                    <td>5 ans</td>
                  </tr>
                  <tr>
                    <td className="font-bold">Master</td>
                    <td>BAC+5</td>
                    <td>2 ans après licence</td>
                  </tr>
                  <tr>
                    <td className="font-bold">Doctorat</td>
                    <td>BAC+8</td>
                    <td>3 ans après master</td>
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
              Le 2iE dispose de plusieurs laboratoires de recherche reconnus internationalement :
            </p>
            <ul className="list-disc list-inside space-y-2 text-base-content/80">
              <li>Laboratoire Eau, Dépollution, Ecosystèmes et Santé (LEDES)</li>
              <li>Laboratoire Energies Renouvelables et Efficacité Energétique (LEREE)</li>
              <li>Laboratoire de Mécanique et des Matériaux (L2M)</li>
              <li>Laboratoire d'Hydraulique et de Modélisation Environnementale (LEHME)</li>
              <li>Centre d'Excellence Régional pour l'Accès à l'Electricité (CERAEE)</li>
            </ul>
          </InfoCard>

          <InfoCard title="Vie étudiante">
            <p className="text-base-content/80">
              Le campus du 2iE offre un cadre de vie moderne et confortable pour les étudiants :
            </p>
            <ul className="list-disc list-inside space-y-2 text-base-content/80 mt-4">
              <li>Résidences universitaires modernes et sécurisées</li>
              <li>Bibliothèque équipée et centre de documentation</li>
              <li>Laboratoires informatiques et salles de travail</li>
              <li>Installations sportives (terrains de football, basketball, volleyball)</li>
              <li>Restaurant universitaire et cafétéria</li>
              <li>Associations étudiantes et clubs (sport, culture, entrepreneuriat)</li>
              <li>Centre médical sur le campus</li>
              <li>Espace de coworking et incubateur d'entreprises</li>
            </ul>
          </InfoCard>

          <InfoCard title="Insertion professionnelle">
            <p className="text-base-content/80">
              Les diplômés du 2iE sont très recherchés sur le marché de l'emploi en Afrique et à l'international. L'institut maintient un taux d'insertion professionnelle élevé grâce à :
            </p>
            <ul className="list-disc list-inside space-y-2 text-base-content/80 mt-4">
              <li>Un réseau d'anciens élèves actif dans plus de 40 pays</li>
              <li>Des stages obligatoires en entreprise tout au long du cursus</li>
              <li>Des forums emploi et rencontres avec les recruteurs</li>
              <li>Un bureau de liaison entreprises-étudiants</li>
              <li>Des projets en partenariat avec l'industrie</li>
              <li>Un accompagnement à l'entrepreneuriat et à l'innovation</li>
            </ul>
          </InfoCard>

          <InfoCard title="Accréditations et reconnaissances">
            <p className="text-base-content/80">
              Le 2iE bénéficie de plusieurs accréditations et reconnaissances qui attestent de la qualité de ses formations :
            </p>
            <ul className="list-disc list-inside space-y-2 text-base-content/80 mt-4">
              <li>Membre de la Conférence des Grandes Écoles (CGE) de France</li>
              <li>Accréditation CTI (Commission des Titres d'Ingénieur)</li>
              <li>Membre du réseau RESCIF (Réseau d'Excellence des Sciences de l'Ingénieur de la Francophonie)</li>
              <li>Labellisé Centre d'Excellence par la Banque Mondiale</li>
              <li>Reconnaissance internationale des diplômes</li>
              <li>Partenaire de l'Agence Universitaire de la Francophonie (AUF)</li>
            </ul>
          </InfoCard>

          <InfoCard title="Informations pratiques">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-bold mb-2">Adresse</h3>
                <p className="text-base-content/80">
                  Rue de la Science<br />
                  01 BP 594 Ouagadougou 01<br />
                  Burkina Faso
                </p>
              </div>
              <div>
                <h3 className="font-bold mb-2">Contact</h3>
                <p className="text-base-content/80">
                  Tél : +226 25 49 28 00<br />
                  Email : 2ie@2ie-edu.org<br />
                  Site web : www.2ie-edu.org
                </p>
              </div>
            </div>
          </InfoCard>

          <InfoCard title="Questions fréquentes">
            <div className="join join-vertical bg-base-100">
              {faqs.map((faq, index) => (
                <FAQItem key={faq.id} faq={faq} isFirst={index === 0} />
              ))}
            </div>
          </InfoCard>

        </div>
      </div>
    </div>
  );
};
export default App;