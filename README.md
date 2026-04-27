# 💚 GreenJob — MVP

Plateforme de mise en relation étudiants / entreprises locales à Saint-Étienne.

## Stack
- React 18 + Vite
- Tailwind CSS v3
- lucide-react (icônes)
- Fonts : DM Sans + Syne (Google Fonts)

## Lancer en local

```bash
npm install
npm run dev
# → http://localhost:5173
```

## Déployer sur Vercel (2 min)

1. Push ce dossier sur GitHub
2. Va sur [vercel.com](https://vercel.com) → "Add New Project"
3. Importe le repo GitHub
4. Vercel détecte Vite automatiquement → clique **Deploy**
5. C'est en ligne 🎉

## Déployer sur Netlify

```bash
npm run build
# Glisse-dépose le dossier /dist sur app.netlify.com/drop
```

## Personnaliser les annonces par défaut

Édite le tableau `ANNONCES_INIT` dans `src/App.jsx` :

```js
const ANNONCES_INIT = [
  {
    id: 1,
    poste: 'Serveur / Serveuse',
    entreprise: 'Brasserie des Alliés',
    quartier: 'Centre-ville',
    salaire: '12€/h',
    cat: 'Restauration',   // Restauration | Livraison | Vente | Manutention
    tel: '0612345678',     // ← numéro WhatsApp du recruteur
  },
  // ...
]
```

## Prochaines étapes (V2)

- [ ] Supabase pour persister les annonces
- [ ] Auth email magiclink (recruteurs)
- [ ] Page profil étudiant
- [ ] Notifications push
