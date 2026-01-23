# Portfolio Mateo DIET

Portfolio web personnel de Mateo DIET, Expert en Ingénierie Logicielle.

## Technologies

- React 18 + TypeScript
- Tailwind CSS + shadcn/ui
- Vite (build)

## Structure

```
client/
  src/
    pages/          # Pages du site
    components/     # Composants réutilisables
    data/           # Données du portfolio
  public/           # Assets statiques (favicon, images)
dist/public/        # Build de production
```

## Installation

```bash
npm install
```

## Développement

```bash
npm run dev
```

## Production

```bash
npm run build
```

Les fichiers de production sont générés dans `dist/public/`.

## Déploiement Firebase

```bash
firebase deploy --only hosting
```

## Personnalisation

Modifier les données dans `client/src/data/portfolioData.ts` :
- `profile` : Informations personnelles
- `presentation` : Texte de présentation
- `competences` : Liste des compétences
- `realisations` : Projets réalisés
- `experiences` : Parcours professionnel et académique

## Contact

- Email : mat.diet@orange.fr
- LinkedIn : https://www.linkedin.com/in/mateo-diet/
