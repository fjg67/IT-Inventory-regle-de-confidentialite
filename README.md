# IT-Inventory — Site Règles de Confidentialité

Site web Premium pour les Règles de Confidentialité (Privacy Policy) de l'application mobile **IT-Inventory**.

## Structure du projet

```
/
├── index.html              → Règles de Confidentialité (page principale)
├── terms.html              → Conditions Générales d'Utilisation
├── legal.html              → Mentions Légales
├── contact.html            → Page de Contact
├── assets/
│   ├── css/
│   │   └── styles.css      → Design System & styles
│   ├── js/
│   │   └── main.js         → Interactions & animations
│   └── images/
│       └── favicon.svg     → Favicon IT-Inventory
└── README.md
```

## Fonctionnalités

- **Design premium** : typographies Sora + DM Sans, palette cohérente, animations fluides
- **Responsive** : mobile, tablette, desktop (breakpoints 480px, 768px, 1024px)
- **Table des matières** : sidebar sticky avec scroll-spy actif
- **Recherche** : filtrage en temps réel des sections
- **Scroll animations** : révélation progressive au scroll (IntersectionObserver)
- **Progress bar** : indicateur de progression de lecture
- **Back to top** : bouton de retour en haut
- **Mobile menu** : navigation overlay animée
- **Toggle FR/EN** : switcher de langue (extensible)
- **Formulaire de contact** : validation côté client
- **Print-friendly** : styles d'impression optimisés
- **SEO** : meta tags, Open Graph, structure HTML sémantique
- **Accessible** : ARIA labels, navigation clavier, contraste suffisant

## Stack technique

- **HTML5** — structure sémantique
- **CSS3** — custom properties, grid, flexbox, animations, backdrop-filter
- **JavaScript vanilla** — zéro dépendance, IIFE pattern
- **Google Fonts** — Sora (headings) + DM Sans (body)

## Déploiement

### Option 1 : GitHub Pages (recommandé)

```bash
# 1. Initialiser le repo
git init
git add .
git commit -m "IT-Inventory Privacy Policy Website"

# 2. Créer un repo sur GitHub puis pousser
git remote add origin https://github.com/VOTRE-USERNAME/it-inventory-privacy.git
git branch -M main
git push -u origin main

# 3. Activer GitHub Pages
# → Settings → Pages → Source : Deploy from branch → main → / (root) → Save
# → Site accessible sur : https://VOTRE-USERNAME.github.io/it-inventory-privacy/
```

### Option 2 : Netlify

1. Aller sur [netlify.com](https://netlify.com)
2. Glisser-déposer le dossier du projet
3. Site déployé instantanément
4. Configurer un domaine personnalisé si souhaité

### Option 3 : Vercel

```bash
npx vercel
```

## URL pour le Google Play Store

Renseignez l'une de ces URLs dans la Google Play Console :

```
https://VOTRE-USERNAME.github.io/it-inventory-privacy/
https://it-inventory-privacy.netlify.app/
https://privacy.it-inventory.app/  (si domaine custom)
```

## Personnalisation

### Informations à compléter

Recherchez `[` dans les fichiers HTML pour trouver les placeholders à remplacer :
- `[Votre adresse]` — adresse postale
- `[Code postal]` — code postal
- `[Ville]` — ville
- `[Prénom Nom]` — directeur de publication
- `[Fonction]` — fonction de la personne
- `[À compléter]` — forme juridique
- `[Numéro SIRET]` — SIRET
- `[Montant]` — capital social
- `[Numéro de téléphone]` — téléphone

### Traduction EN

Le toggle FR/EN est prêt dans l'interface. Pour l'activer :
1. Créer un fichier `assets/js/translations.js` avec les traductions
2. Utiliser des attributs `data-i18n` sur les éléments à traduire
3. Ou créer des pages séparées (`/en/index.html`, etc.)

## Checklist avant mise en ligne

- [ ] Compléter les informations entre crochets `[...]`
- [ ] Vérifier les adresses email (privacy@, dpo@, support@, contact@)
- [ ] Tester sur mobile, tablette et desktop
- [ ] Vérifier la performance (< 3s de chargement)
- [ ] Valider HTML via [W3C Validator](https://validator.w3.org)
- [ ] Tester les liens (navigation, mailto, CNIL)
- [ ] Configurer le formulaire de contact (backend ou service tiers)
- [ ] Déployer et tester l'URL finale
- [ ] Renseigner l'URL dans la Google Play Console

## Licence

© 2026 IT-Inventory. Tous droits réservés.
