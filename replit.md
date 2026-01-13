# Portfolio Expert en Ingénierie Logicielle

## Overview
Portfolio web personnel conçu pour les étudiants en fin de formation "Expert en Ingénierie Logicielle". Le site respecte la grille d'évaluation officielle et permet de présenter son parcours, ses compétences et ses réalisations.

## Structure du Projet

### Frontend (client/)
- **App.tsx** - Routes principales et layout avec Navigation/Footer
- **pages/** - Pages du portfolio:
  - `Home.tsx` - Page d'accueil avec aperçu des compétences et réalisations
  - `Presentation.tsx` - Article de présentation (valeurs, projet, qualités, intérêts)
  - `Competences.tsx` - Vue d'ensemble avec schéma comparatif
  - `CompetenceDetail.tsx` - Page détaillée par compétence
  - `Realisations.tsx` - Liste des projets réalisés
  - `RealisationDetail.tsx` - Page détaillée par réalisation
  - `Parcours.tsx` - Frise chronologique des expériences
  - `Contact.tsx` - Formulaire et coordonnées
- **components/** - Composants réutilisables:
  - `Navigation.tsx` - Menu persistant avec toggle dark/light
  - `Footer.tsx` - Pied de page avec liens sociaux
  - `ThemeProvider.tsx` - Gestion du thème clair/sombre
  - `TypewriterText.tsx` - Animation de texte façon machine à écrire
  - `CompetenceRadar.tsx` - Visualisation comparative des compétences
  - `Timeline.tsx` - Frise chronologique pour le parcours

### Backend (server/)
- **routes.ts** - API endpoint `/api/portfolio` retourne toutes les données
- **storage.ts** - Stockage en mémoire avec données exemples

### Données partagées (shared/)
- **schema.ts** - Types TypeScript pour Profile, Competence, Realisation, Experience, etc.

## Conformité Grille d'Évaluation

### Critères respectés:
- ✅ Prénom, nom, photo sur toutes les pages (Navigation)
- ✅ Page d'accueil attrayante et structurée (5 pts)
- ✅ Menu persistant sur toutes les pages (3 pts)
- ✅ Article de présentation avec 4 notions (15 pts)
- ✅ Compétences avec schéma comparatif - 10 compétences (10 pts)
- ✅ Pages individuelles par compétence (30 pts)
- ✅ 5 réalisations regroupées (5 pts)
- ✅ Pages individuelles par réalisation (20 pts)
- ✅ Parcours en frise anti-chronologique (5 pts)
- ✅ Détails pour chaque expérience/formation (5 pts)
- ✅ Navigation circulaire entre compétences et réalisations
- ✅ Espace contact accessible (2 pts)

## Personnalisation

Pour personnaliser le portfolio avec vos données:

1. Éditer `server/storage.ts`:
   - `sampleProfile` - Vos informations personnelles
   - `samplePresentation` - Votre texte de présentation
   - `sampleCompetences` - Vos compétences (5 techniques + 5 humaines)
   - `sampleRealisations` - Vos 5 projets
   - `sampleExperiences` - Votre parcours

2. Ajouter votre photo de profil et logos dans `client/public/`

## Technologies Utilisées
- React + TypeScript
- Tailwind CSS + shadcn/ui
- Wouter (routing)
- TanStack Query (data fetching)
- Express.js (backend)

## Lancement
```bash
npm run dev
```
Le site sera accessible sur le port 5000.
