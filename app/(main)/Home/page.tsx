import React from 'react';
import EntetePage from '@/components/entete';
import StudentTable from '@/components/StudentTable';
import { Student } from '@/components/StudentRow';

const App = () => {
  const students: Student[] = [
    {
      id: '1',
      matricule: '0001',
      nom: 'Stark',
      prenom: 'Tony',
      image: 'https://api.dicebear.com/9.x/avataaars/svg?seed=TonyStark',
      origin: 'Avengers',
      email: 'tony.stark@2ie-edu.org',
      filiere: 'Génie Civil',
      badge: 'primary',
      badgeText: 'Licence 3',
      niveau: 'L3'
    },
    {
      id: '2',
      matricule: '0002',
      nom: 'Granger',
      prenom: 'Hermione',
      image: 'https://api.dicebear.com/9.x/avataaars/svg?seed=HermioneGranger',
      origin: 'Harry Potter',
      email: 'hermione.granger@2ie-edu.org',
      filiere: 'Génie Informatique',
      badge: 'secondary',
      badgeText: 'Master 1',
      niveau: 'M1'
    },
    {
      id: '3',
      matricule: '0003',
      nom: 'Croft',
      prenom: 'Lara',
      image: 'https://api.dicebear.com/9.x/avataaars/svg?seed=LaraCroft',
      origin: 'Tomb Raider',
      email: 'lara.croft@2ie-edu.org',
      filiere: 'Génie Électrique',
      badge: 'accent',
      badgeText: 'Licence 2',
      niveau: 'L2'
    },
    {
      id: '4',
      matricule: '0004',
      nom: 'Wayne',
      prenom: 'Bruce',
      image: 'https://api.dicebear.com/9.x/avataaars/svg?seed=BruceWayne',
      origin: 'Batman',
      email: 'bruce.wayne@2ie-edu.org',
      filiere: 'Hydraulique',
      badge: 'info',
      badgeText: 'Master 2',
      niveau: 'M2'
    },
    {
      id: '5',
      matricule: '0005',
      nom: 'Everdeen',
      prenom: 'Katniss',
      image: 'https://api.dicebear.com/9.x/avataaars/svg?seed=KatnissEverdeen',
      origin: 'Hunger Games',
      email: 'katniss.everdeen@2ie-edu.org',
      filiere: 'Énergies Renouvelables',
      badge: 'success',
      badgeText: 'Licence 3',
      niveau: 'L3'
    },
    {
      id: '6',
      matricule: '0006',
      nom: 'Parker',
      prenom: 'Peter',
      image: 'https://api.dicebear.com/9.x/avataaars/svg?seed=PeterParker',
      origin: 'Spider-Man',
      email: 'peter.parker@2ie-edu.org',
      filiere: 'Mines et Géologie',
      badge: 'warning',
      badgeText: 'Licence 1',
      niveau: 'L1'
    }
  ];

  return (
      <div className="min-h-screen bg-base-200 p-8">
        <EntetePage 
          Titre="Liste des Étudiants"
          Titre2="2iE"
          SousTitle="Gestion des étudiants de l'institut"
        />
        
        <StudentTable students={students} />
      </div>
  );
};

export default App;
