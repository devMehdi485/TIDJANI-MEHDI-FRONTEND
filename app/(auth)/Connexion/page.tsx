"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import EntetePage from '@/components/entete';
import Image2IE from '@/components/image2IE';
import FormField from '@/components/FormField';

const App = () => {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/Home');
  };

  return (
    <div className="min-h-screen bg-base-200 flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-xl">
        <div className="flex justify-center mb-6">
          <Image2IE width={200} height={200} />
        </div>
        
        <div className="text-center mb-10">
          <EntetePage 
            Titre="CONNEXION" 
            Titre2="" 
            SousTitle="Accédez à votre espace étudiant" 
          />
        </div>
        
        <fieldset className="fieldset bg-base-100 border-primary rounded-2xl w-full border-2 p-10 shadow-2xl">
          <legend className="fieldset-legend text-xl font-bold px-4">Connexion</legend>

          <FormField
            label="Email"
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="mehdi@2ie-edu.org"
            required
            className="mb-6"
          />

          <div className="form-control mb-8">
            <label className="label">
              <span className="label-text font-semibold text-base">Mot de passe</span>
            </label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input input-bordered w-full h-12" 
              placeholder="••••••••" 
              required
            />
            <label className="label">
              <a href="#" className="label-text-alt link link-hover text-sm">Mot de passe oublié ?</a>
            </label>
          </div>

          <button onClick={handleSubmit} className="btn btn-primary w-full h-14 text-lg font-semibold">
            Se connecter
          </button>

          <div className="divider my-6">OU</div>

          <div className="text-center">
            <span className="text-sm">Vous n'avez pas de compte ? </span>
            <Link href="./Inscription" className="link link-primary text-sm font-semibold hover:underline">
              Inscrivez-vous
            </Link>
          </div>
        </fieldset>
      </div>
    </div>
  );
};

export default App;