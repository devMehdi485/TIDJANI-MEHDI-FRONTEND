"use client";
import React, { useState } from 'react';

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Message envoyé avec succès!');
    setFormData({ nom: '', email: '', message: '' });
  };

  return (
    <div className="card bg-base-100 shadow-xl mt-8 max-w-2xl mx-auto">
      <div className="card-body">
        <h2 className="card-title text-2xl mb-4">Envoyez-nous un message</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold text-base">Nom complet</span>
            </label>
            <input
              type="text"
              name="nom"
              value={formData.nom}
              onChange={handleChange}
              placeholder="Votre nom"
              className="input input-bordered w-full h-12"
              required
            />
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold text-base">Email</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="email@email.com"
              className="input input-bordered w-full h-12"
              required
            />
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold text-base">Message</span>
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Votre message"
              className="textarea textarea-bordered h-32 w-full"
              required
            ></textarea>
          </div>

          <button type="submit" className="btn btn-primary w-full h-12">
            Envoyer le message
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;
