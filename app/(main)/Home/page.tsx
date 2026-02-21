import React from 'react';
import EntetePage from '@/components/entete';
import StudentTable from '@/components/StudentTable';
import { Student } from '@/components/StudentRow';
import studentsData from '@/components/students.json';

const App = () => {
  const students: Student[] = studentsData as Student[];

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
