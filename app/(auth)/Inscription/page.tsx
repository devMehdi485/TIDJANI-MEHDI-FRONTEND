"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import EntetePage from '@/components/entete';
import Image2IE from '@/components/image2IE';
import FormField from '@/components/FormField';

const App = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    dateNaissance: '',
    adresse: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Inscription:', formData);
    router.push('/Home');
  };

  return (
    <div className="min-h-screen bg-base-200 flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-3xl">
        <div className="flex justify-center mb-6">
          <Image2IE width={200} height={200} />
        </div>
        
        <div className="text-center mb-10">
          <EntetePage 
            Titre="INSCRIPTION" 
            Titre2="" 
            SousTitle="Créez votre compte étudiant 2iE" 
          />
        </div>
        
        <fieldset className="fieldset bg-base-100 border-primary rounded-2xl border-2 p-10 w-full shadow-2xl">
          <legend className="fieldset-legend text-xl font-bold px-4">Informations personnelles</legend>

          <div className="grid md:grid-cols-2 gap-6">
            <FormField
              label="Nom"
              type="text"
              name="nom"
              value={formData.nom}
              onChange={handleChange}
              placeholder="Votre nom"
              required
            />
            <FormField
              label="Prénom"
              type="text"
              name="prenom"
              value={formData.prenom}
              onChange={handleChange}
              placeholder="Votre prénom"
              required
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <FormField
              label="Email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="email@exemple.com"
              required
            />
            <FormField
              label="Téléphone"
              type="tel"
              name="telephone"
              value={formData.telephone}
              onChange={handleChange}
              placeholder="+226 XX XX XX XX"
              required
            />
          </div>

          <FormField
            label="Date de naissance"
            type="date"
            name="dateNaissance"
            value={formData.dateNaissance}
            onChange={handleChange}
            required
            className="mt-6"
          />

          <FormField
            label="Adresse"
            type="text"
            name="adresse"
            value={formData.adresse}
            onChange={handleChange}
            placeholder="Votre adresse complète"
            required
            className="mt-6"
          />

          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <FormField
              label="Mot de passe"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
            />
            <FormField
              label="Confirmer le mot de passe"
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="••••••••"
              required
            />
          </div>

          <button onClick={handleSubmit} className="btn btn-primary w-full mt-8 h-14 text-lg font-semibold">
            S'inscrire
          </button>

          <div className="divider my-6">OU</div>

          <div className="text-center">
            <span className="text-sm">Vous avez déjà un compte ? </span>
            <Link href="./Connexion" className="link link-primary text-sm font-semibold hover:underline">
              Connectez-vous
            </Link>
          </div>
        </fieldset>
      </div>
    </div>
  );
};

export default App;
