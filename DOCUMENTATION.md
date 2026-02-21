# Documentation - Plateforme Étudiants 2iE

## 📋 Vue d'ensemble

Cette application web est une plateforme de gestion pour les étudiants de l'Institut International d'Ingénierie de l'Eau et de l'Environnement (2iE). Elle permet la gestion des inscriptions, connexions, et affichage des informations étudiantes.

## 🛠️ Technologies utilisées

- **Framework** : Next.js 14+ (App Router)
- **Language** : TypeScript
- **Styling** : Tailwind CSS + DaisyUI
- **Structure** : React Components

---

## 📄 Pages du site

### 1. Page d'accueil (`/`)
**Fichier** : `app/page.tsx`

**Description** : 
- Page d'accueil simple avec le logo 2iE
- Titre de bienvenue "Bienvenue sur la Plateforme Etudiant du 2iE"
- Deux boutons d'action :
  - Bouton "Se connecter" (redirection vers `/Connexion`)
  - Bouton "S'inscrire" (redirection vers `/Inscription`)

**Composants utilisés** :
- `Image2IE` : Logo de l'institut
- `EntetePage` : En-tête avec titre et sous-titre
- `Seconnecter` : Bouton de connexion
- `Inscription` : Bouton d'inscription

**Navbar/Footer** : Non présents (layout spécifique)

---

### 2. Page Connexion (`/Connexion`)
**Fichier** : `app/Connexion/page.tsx`

**Description** :
- Formulaire de connexion pour les étudiants existants
- Redirection automatique vers `/Home` après connexion réussie

**Champs du formulaire** :
- Email
- Mot de passe

**Fonctionnalités** :
- Formulaire avec validation client-side
- Redirection vers `/Home` via `useRouter` après soumission
- Lien vers la page d'inscription

**Composants utilisés** :
- `Image2IE` : Logo 2iE
- `EntetePage` : En-tête "CONNEXION"
- Formulaire avec `fieldset` DaisyUI

**Navbar/Footer** : Non présents (layout spécifique)

---

### 3. Page Inscription (`/Inscription`)
**Fichier** : `app/Inscription/page.tsx`

**Description** :
- Formulaire d'inscription complet pour nouveaux étudiants
- Redirection automatique vers `/Home` après inscription réussie

**Champs du formulaire** :
- Nom
- Prénom
- Email
- Téléphone
- Date de naissance
- Adresse
- Mot de passe
- Confirmation du mot de passe

**Fonctionnalités** :
- Formulaire avec validation client-side
- Tous les champs sont requis
- Redirection vers `/Home` via `useRouter` après soumission
- Lien vers la page de connexion

**Composants utilisés** :
- `Image2IE` : Logo 2iE
- `EntetePage` : En-tête "INSCRIPTION"
- Formulaire avec `fieldset` DaisyUI

**Navbar/Footer** : Non présents (layout spécifique)

---

### 4. Page Home (`/Home`)
**Fichier** : `app/Home/page.tsx`

**Description** :
- Page principale après connexion/inscription
- Affiche la liste des étudiants inscrits dans un tableau
- Page de gestion des étudiants

**Contenu** :
- **Titre** : "Liste des Étudiants 2iE"
- **Tableau des étudiants** avec les colonnes :
  - Checkbox de sélection
  - Matricule (ex: ET2024001)
  - Nom & Prénom avec avatar
  - Email (@2ie-edu.org)
  - Filière et niveau (badge)
  - Niveau (L1, L2, L3, M1, M2)
  - Actions (bouton "détails")

**Étudiants affichés** (6 étudiants de la pop culture) :
1. **Tony Stark** - ET2024001 - Génie Civil (L3)
2. **Hermione Granger** - ET2024002 - Génie Informatique (M1)
3. **Lara Croft** - ET2024003 - Génie Électrique (L2)
4. **Bruce Wayne** - ET2024004 - Hydraulique (M2)
5. **Katniss Everdeen** - ET2024005 - Énergies Renouvelables (L3)
6. **Peter Parker** - ET2024006 - Mines et Géologie (L1)

**Statistiques** :
- Total : 6 étudiants inscrits en 2024

**Composants utilisés** :
- `Navbar` : Barre de navigation
- `Fooder` : Pied de page
- `EntetePage` : En-tête de page
- Table DaisyUI avec avatars

**Navbar/Footer** : Présents

---

### 5. Page À propos (`/A-propos`)
**Fichier** : `app/A-propos/page.tsx`

**Description** :
- Page d'information sur la plateforme

**Contenu** :
- **Titre** : "À propos de la Plateforme 2iE"
- **Section** : "Qui sommes-nous ?"
- Description de la plateforme et de ses objectifs

**Composants utilisés** :
- `Navbar` : Barre de navigation
- `Fooder` : Pied de page
- `EntetePage` : En-tête de page
- Card DaisyUI pour le contenu

**Navbar/Footer** : Présents

---

### 6. Page Bourse (`/Bourse`)
**Fichier** : `app/Bourse/page.tsx`

**Description** :
- Page dédiée à la gestion des bourses (en développement)

**Contenu** :
- Texte simple : "Bourse"

**Composants utilisés** :
- `Navbar` : Barre de navigation
- `Fooder` : Pied de page

**Navbar/Footer** : Présents

**État** : Page en cours de développement

---

### 7. Page Contacts (`/Contacts`)
**Fichier** : `app/Contacts/page.tsx`

**Description** :
- Formulaire de contact pour communiquer avec l'administration

**Champs du formulaire** :
- Nom
- Email
- Message (textarea)

**Fonctionnalités** :
- Formulaire avec validation
- Alert de confirmation après envoi
- Réinitialisation du formulaire après envoi

**Composants utilisés** :
- `Navbar` : Barre de navigation
- `Fooder` : Pied de page
- `EntetePage` : En-tête "Contactez-nous"
- Form avec Card DaisyUI

**Navbar/Footer** : Présents

---

## 🧩 Composants réutilisables

### `EntetePage`
**Fichier** : `components/entete.tsx`
- Affiche un en-tête avec titre principal, sous-titre et description
- Props : `Titre`, `Titre2`, `SousTitle`

### `Image2IE`
**Fichier** : `components/image2IE.tsx`
- Affiche le logo de l'institut 2iE
- Props : `width`, `height`, `className` (optionnel)

### `Navbar`
**Fichier** : `components/Navbar.tsx`
- Barre de navigation principale
- Liens vers les différentes pages du site

### `Fooder`
**Fichier** : `components/fooder.tsx`
- Pied de page du site
- Informations de copyright et liens

### `Seconnecter`
**Fichier** : `components/Seconnecter.tsx`
- Bouton de connexion avec lien vers `/Connexion`

### `Inscription`
**Fichier** : `components/inscription.tsx`
- Bouton d'inscription avec lien vers `/Inscription`

---

## 🗂️ Structure des layouts

### Layout principal (`app/layout.tsx`)
- Layout de base sans Navbar ni Footer
- Permet des layouts spécifiques par route

### Layouts spécifiques

**Pages sans Navbar/Footer** :
- `/Home` - `app/Home/layout.tsx`
- `/Connexion` - `app/Connexion/layout.tsx`
- `/Inscription` - `app/Inscription/layout.tsx`

**Pages avec Navbar/Footer** :
- `/A-propos`
- `/Bourse`
- `/Contacts`
- `/` (page d'accueil)

---

## 🎨 Design et UX

### Thème
- DaisyUI avec thème personnalisable
- Couleurs : base-100, base-200, base-300
- Badges colorés pour les niveaux d'études

### Responsive
- Design adaptatif mobile/desktop
- Tableaux avec overflow-x-auto
- Classes Tailwind responsive

### Navigation
- Flow utilisateur clair :
  1. Page d'accueil → Connexion/Inscription
  2. Connexion/Inscription → Home (automatique)
  3. Home → Liste des étudiants

---

## 🔐 Fonctionnalités de sécurité

### Formulaires
- Validation côté client
- Champs requis
- Types d'input appropriés (email, password, tel, date)

### Navigation
- Redirection automatique après connexion/inscription
- Utilisation de `useRouter` pour la navigation programmatique

---

## 📊 Données

### Étudiants (Mock Data)
- 6 étudiants fictifs de la pop culture
- Matricules : ET2024001 à ET2024006
- Filières : Génie Civil, Informatique, Électrique, Hydraulique, Énergies Renouvelables, Mines
- Niveaux : L1, L2, L3, M1, M2

### Structure des données étudiants
```typescript
{
  matricule: string,      // ex: "ET2024001"
  nom: string,           // ex: "Tony Stark"
  origine: string,       // ex: "Avengers"
  email: string,         // ex: "tony.stark@2ie-edu.org"
  filiere: string,       // ex: "Génie Civil"
  niveau: string,        // ex: "L3"
  avatar: string         // URL de l'image
}
```

---

## 🚀 Évolutions futures possibles

1. **Authentification réelle** avec backend
2. **Base de données** pour stocker les étudiants
3. **CRUD complet** : Ajouter, modifier, supprimer des étudiants
4. **Page profil** étudiant avec détails complets
5. **Gestion des bourses** (page Bourse à développer)
6. **Dashboard** avec statistiques
7. **Notifications** système
8. **Export** de données (PDF, Excel)
9. **Recherche et filtres** dans la liste des étudiants
10. **Upload de documents** (photos, CV, etc.)

---

## 📝 Notes techniques

- **Next.js App Router** : Utilisation de la nouvelle structure de routing
- **Client Components** : Pages avec formulaires marquées "use client"
- **TypeScript** : Typage strict pour une meilleure maintenance
- **CSS Modules** : Styling avec Tailwind et DaisyUI
- **Navigation** : Utilisation de `next/link` et `next/navigation`

---

## 👥 Contact et Support

Pour toute question ou suggestion concernant la plateforme, utilisez la page `/Contacts`.

---

**Version** : 1.0.0  
**Dernière mise à jour** : Février 2026  
**Développé pour** : Institut International d'Ingénierie de l'Eau et de l'Environnement (2iE)
