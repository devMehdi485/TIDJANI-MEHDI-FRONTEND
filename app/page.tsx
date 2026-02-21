import React from 'react';

import Image from 'next/image';
import { HeadManagerContext } from 'next/dist/server/route-modules/app-page/vendored/contexts/entrypoints';
import Header from '@/components/Header';
import Image2IE from '@/components/image2IE';
import Seconnecter from '@/components/Seconnecter';
import Inscription from '@/components/inscription';
import EntetePage from '@/components/entete';

const App = () => {
  return (
    <>
      
      <div className="min-h-screen bg-base-200 flex flex-col items-center justify-center ">
        
        <Image2IE width={300} height={300} />
          
        <div>
          <EntetePage 
            Titre="Bienvenue sur la Plateforme" 
            Titre2="Etudiant du 2iE" 
            SousTitle="Cette plateforme vous permet de gérer vos inscriptions et connexions facilement." 
          />
        </div>
        <div className="mb-4">
          <Seconnecter/>
        </div>
        <div>
          <Inscription/>
        </div>
      </div>
    </>
  );
};
export default App;