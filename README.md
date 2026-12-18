# MMI Hub

Portail simple qui rassemble les sites et projets de la promo MMI.

## Lancer en local

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:3000.

## Ajouter ou modifier un projet

Dans `app/page.tsx`, modifie la liste `projects` en haut du fichier.

- `name` : nom du site
- `description` : courte description
- `category` : catégorie affichée
- `url` : adresse du site (remplace `#` par le vrai lien)
- `status` : texte affiché sous la carte

Pour changer l'icône, importe une icône depuis `lucide-react`, puis utilise-la dans `icon`.

## Déployer sur Vercel

1. Crée un dépôt GitHub et envoie-y le contenu de ce dossier.
2. Sur Vercel, clique sur **Add New → Project**.
3. Importe le dépôt GitHub.
4. Garde les réglages détectés par défaut, puis clique sur **Deploy**.

Aucune variable d'environnement n'est nécessaire pour cette première version.
