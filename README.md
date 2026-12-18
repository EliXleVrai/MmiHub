# MMI HUB

Portail centralisé des sites créés par la promo MMI.

## Démarrer en local

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:3000.

## Ajouter un site

Modifier `src/data/projects.ts` et ajouter un objet au tableau `projects` :
- `name` : nom du site
- `description` : courte description
- `category` : catégorie affichée
- `url` : adresse du site
- `icon` : chemin vers le logo dans `public/projects/` (facultatif)
- `initials` : initiales de secours si aucun logo n'est fourni

Les entrées de démonstration sont clairement identifiées et doivent être remplacées par les vrais liens de la promo.

## Déploiement Vercel

1. Créer un dépôt GitHub et y envoyer le contenu de ce dossier.
2. Sur Vercel, importer le dépôt GitHub.
3. Garder les paramètres Next.js par défaut et cliquer sur Deploy.
