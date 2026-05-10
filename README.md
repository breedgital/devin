# BREEDGITAL - Site Web Officiel

Site web officiel de BREEDGITAL, bureau d'étude spécialisé en consulting IT, développement et Data/IA basé à Alger.

## 🚀 Technologies

- **React 18** avec TypeScript
- **React Router 7** pour la navigation
- **Tailwind CSS v4** pour le styling
- **Lucide React** pour les icônes
- **Vite** comme bundler

## 📁 Structure du Projet

```
src/
├── app/
│   ├── components/          # Composants réutilisables
│   │   ├── Navigation.tsx   # Barre de navigation
│   │   ├── Footer.tsx       # Pied de page
│   │   └── ui/              # Composants UI
│   ├── pages/               # Pages principales
│   │   ├── Home.tsx         # Page d'accueil
│   │   ├── Services.tsx     # Page services
│   │   ├── Products.tsx     # Page produits
│   │   ├── About.tsx        # Page à propos
│   │   ├── Contact.tsx      # Page contact
│   │   ├── Careers.tsx      # Page carrières
│   │   ├── Blog.tsx         # Liste des articles
│   │   ├── BlogArticle.tsx  # Détails d'un article
│   │   └── admin/           # Pages admin
│   │       ├── AdminLogin.tsx
│   │       ├── AdminLayout.tsx
│   │       ├── AdminDashboard.tsx
│   │       ├── AdminArticles.tsx
│   │       └── AdminSettings.tsx
│   ├── App.tsx              # Composant racine
│   └── routes.tsx           # Configuration des routes
└── styles/                  # Styles globaux
```

## 🎨 Charte Graphique

### Couleurs
- **Navy foncé** : `#080D2A` (fond principal)
- **Coral** : `#FF5C35` (CTAs et accents)
- **Teal** : `#4FC3F7` (données/analytics)
- **Purple** : `#9B59B6` (IA/tech)
- **Green** : `#2ECC71` (développement)

### Typographie
- **Montserrat** : Titres et headings (font-black, font-bold)
- **Inter** : Corps de texte et UI

### Design System
- Dégradés : Linear gradients pour les CTAs et le logo
- Bordures : Arrondies (rounded-xl, rounded-2xl)
- Ombres : Subtiles avec hover effects
- Animations : Transitions douces sur hover

## 🌐 Pages Disponibles

### Pages Publiques
1. **Accueil** (`/`) - Hero, services, méthodologie, équipe, CTA
2. **Services** (`/services`) - Développement web, Data/IA, Dataviz, Mobile
3. **Produits** (`/products`) - Solutions et produits BREEDGITAL
4. **À propos** (`/about`) - Histoire, équipe, valeurs
5. **Contact** (`/contact`) - Formulaire de contact et informations
6. **Carrières** (`/careers`) - Offres d'emploi et formulaire de candidature
7. **Blog** (`/blog`) - Liste des articles de blog
8. **Article** (`/blog/:slug`) - Détails d'un article

### Espace Administrateur
- **Login** (`/admin/login`)
- **Dashboard** (`/admin/dashboard`) - Statistiques et aperçu
- **Articles** (`/admin/articles`) - Gestion des articles de blog
- **Paramètres** (`/admin/settings`) - Configuration du site

## 🔐 Accès Admin

### Connexion
Accédez à l'espace admin via `/admin/login` ou le lien discret dans le footer.

**Identifiants de démonstration :**
- Email : `admin@breedgital.com`
- Mot de passe : `admin123`

### Fonctionnalités Admin
- 📊 **Dashboard** : Vue d'ensemble avec statistiques en temps réel
- 📝 **Gestion des articles** : Créer, modifier, supprimer les articles de blog
- ⚙️ **Paramètres** : Configuration du site, emails, sécurité, notifications

### Sécurité
L'authentification est gérée via localStorage (pour la démo). En production, utilisez :
- JWT tokens
- Backend sécurisé (Node.js/Express, Django, etc.)
- Variables d'environnement pour les secrets
- HTTPS obligatoire

## 📝 Blog

### Articles Disponibles
Les articles de blog sont actuellement statiques. Voici les slugs disponibles :
- `ai-business` - L'IA au service des entreprises algériennes
- `data-analytics` - Data Analytics pour mieux décider

### Ajouter un Article
1. Allez dans `/admin/articles`
2. Cliquez sur "Nouvel article"
3. Remplissez le formulaire
4. Publiez ou enregistrez en brouillon

Pour l'instant, les articles sont codés en dur dans `BlogArticle.tsx`. Pour une solution dynamique, connectez-vous à :
- Un CMS headless (Strapi, Contentful, Sanity)
- Une base de données (PostgreSQL, MongoDB)
- Un fichier JSON ou Markdown

## 🛠️ Développement

### Installation
```bash
pnpm install
```

### Démarrage
Le serveur Vite est déjà en cours d'exécution dans cet environnement Figma Make.
Utilisez la surface de prévisualisation pour voir le résultat.

### Commandes Utiles
```bash
# Installer une dépendance
pnpm add <package>

# Lire un fichier
cat src/app/pages/Home.tsx

# Lister les fichiers
ls -la src/app/pages/
```

## 🎯 Fonctionnalités Clés

### Navigation
- Navigation sticky avec backdrop blur
- Logo dégradé teal-purple
- CTAs visibles : "Demander un devis" et "Rejoignez-nous"
- Menu mobile responsive

### Hero Section
- Background dégradé navy avec pattern grid
- Anneaux animés (optionnel)
- CTAs prominents
- Statistiques clés

### Formulaires
- Contact : Nom, email, entreprise, message
- Carrières : Upload CV, lettre de motivation
- Newsletter : Inscription dans le blog
- Validation côté client

### Responsive Design
- Mobile-first approach
- Breakpoints Tailwind (sm, md, lg, xl)
- Grids adaptatives
- Navigation hamburger sur mobile

## 🚀 Déploiement

### En Production
1. **Build** : `pnpm build` (génère le dossier `dist/`)
2. **Hébergement** : 
   - Vercel (recommandé pour React)
   - Netlify
   - AWS S3 + CloudFront
   - DigitalOcean App Platform

### Variables d'Environnement
Créez un fichier `.env` pour :
```env
VITE_API_URL=https://api.breedgital.com
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_KEY=your-supabase-key
```

## 📊 Intégrations Futures

### Backend (Recommandé)
- **Supabase** : Auth, Database, Storage
- **Firebase** : Auth, Firestore, Hosting
- **Node.js + Express** : API custom
- **Django/FastAPI** : Backend Python

### CMS
- **Strapi** : CMS headless open-source
- **Contentful** : CMS cloud
- **Sanity** : CMS moderne

### Analytics
- **Google Analytics 4**
- **Plausible** : Privacy-friendly
- **Mixpanel** : Product analytics

### Email
- **SendGrid** : Emails transactionnels
- **Mailchimp** : Newsletter
- **Resend** : Modern email API

## 🤝 Contribution

Ce projet est développé par l'équipe BREEDGITAL.

### Team
- **Lyes Younes Asmar** - CEO & Co-fondateur
- **Mohamed Amine Asmar** - CTO & Co-fondateur

## 📞 Contact

- **Email** : contact@breedgital.com
- **Localisation** : Alger, Algérie
- **Site Web** : https://breedgital.com

---

**Made with ❤️ by BREEDGITAL** | Transforming Ideas into Digital Excellence
