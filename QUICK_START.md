# ⚡ BREEDGITAL - Quick Start

## 🚀 Lancement rapide

L'application est déjà en cours d'exécution dans Figma Make.
Utilisez la surface de prévisualisation pour naviguer dans l'application.

---

## 🔗 URLs Principales

### Pages Publiques

| Page | URL | Description |
|------|-----|-------------|
| Accueil | `/` | Page d'accueil avec hero et services |
| Services | `/services` | 4 services détaillés |
| Produits | `/products` | Solutions BREEDGITAL |
| À propos | `/about` | Histoire et équipe |
| Contact | `/contact` | Formulaire de contact |
| Carrières | `/careers` | Offres d'emploi |
| Blog | `/blog` | Liste des articles |
| Article | `/blog/:slug` | Détails d'un article |

### Articles de Blog Disponibles

| Titre | Slug | Catégorie |
|-------|------|-----------|
| L'IA au service des entreprises algériennes | `ai-business` | IA |
| Data Analytics : Comment exploiter vos données | `data-analytics` | Data |
| Les tendances du développement web en 2026 | `web-trends` | Développement |
| Machine Learning : Par où commencer ? | `ml-guide` | IA |
| Transformation digitale : Les étapes clés | `digital-transformation` | Transformation Digitale |
| Sécurité des applications web | `web-security` | Développement |

**Exemples d'URLs :**
```
/blog/ai-business
/blog/data-analytics
/blog/web-trends
```

---

## 🔐 Espace Administrateur

### Connexion

**URL :** `/admin/login`

**Identifiants de démonstration :**
```
Email    : admin@breedgital.com
Mot de passe : admin123
```

> ⚠️ **Note :** Ces identifiants sont pour la démo uniquement.

### Pages Admin

| Page | URL | Description |
|------|-----|-------------|
| Login | `/admin/login` | Page de connexion |
| Dashboard | `/admin/dashboard` | Tableau de bord |
| Articles | `/admin/articles` | Gestion des articles |
| Paramètres | `/admin/settings` | Configuration |

**Accès rapide :**
1. Cliquez sur "Admin" dans le footer (lien discret)
2. Ou allez directement à `/admin/login`
3. Connectez-vous avec les identifiants ci-dessus
4. Vous êtes redirigé vers `/admin/dashboard`

---

## 📋 Checklist de Navigation

### ✅ Test Rapide (2 minutes)

1. **Page d'accueil**
   - [ ] Ouvrir `/`
   - [ ] Voir le hero avec dégradé navy
   - [ ] Scroll vers les services
   - [ ] Clic sur "Demander un devis" → va vers `/contact`

2. **Blog**
   - [ ] Clic sur "Blog" dans le menu
   - [ ] Filtrer par catégorie "IA"
   - [ ] Clic sur un article
   - [ ] Lire le contenu
   - [ ] Clic "Retour au blog"

3. **Admin**
   - [ ] Clic "Admin" dans le footer
   - [ ] Login avec `admin@breedgital.com` / `admin123`
   - [ ] Voir le dashboard
   - [ ] Clic "Articles"
   - [ ] Clic "Nouvel article"
   - [ ] Fermer le modal
   - [ ] Déconnexion

---

## 🎨 Charte Graphique

### Couleurs Principales

```css
Navy foncé : #080D2A (backgrounds)
Coral      : #FF5C35 (CTAs)
Teal       : #4FC3F7 (Data)
Purple     : #9B59B6 (IA)
Green      : #2ECC71 (Dev)
Orange     : #FF8C00 (Dégradés)
```

### Typographie

```css
Titres  : 'Montserrat', sans-serif (font-weight: 700, 800)
Corps   : 'Inter', sans-serif (font-weight: 400, 500, 600, 700)
```

---

## 📦 Structure du Projet

```
src/app/
├── App.tsx                 # Root
├── routes.tsx              # Routes
├── components/
│   ├── Navigation.tsx      # Navbar
│   ├── Footer.tsx          # Footer
│   └── ui/                 # Composants UI
├── pages/
│   ├── Home.tsx            # Accueil
│   ├── Services.tsx        # Services
│   ├── Products.tsx        # Produits
│   ├── About.tsx           # À propos
│   ├── Contact.tsx         # Contact
│   ├── Careers.tsx         # Carrières
│   ├── Blog.tsx            # Liste blog
│   ├── BlogArticle.tsx     # Détails article
│   ├── Root.tsx            # Layout public
│   ├── NotFound.tsx        # 404
│   └── admin/
│       ├── AdminLogin.tsx     # Login
│       ├── AdminLayout.tsx    # Layout admin
│       ├── AdminDashboard.tsx # Dashboard
│       ├── AdminArticles.tsx  # Gestion articles
│       └── AdminSettings.tsx  # Paramètres
```

---

## 🛠️ Technologies

| Catégorie | Technologie | Version |
|-----------|-------------|---------|
| Core | React | 18.3.1 |
| Routing | React Router | 7.13.0 |
| Styling | Tailwind CSS | 4.1.12 |
| Icons | Lucide React | 0.487.0 |
| Forms | React Hook Form | 7.55.0 |
| Build | Vite | 6.3.5 |

---

## 📝 Features Principales

### Design
✅ Charte graphique BREEDGITAL respectée  
✅ Logo dégradé teal-purple  
✅ Palette coral pour CTAs  
✅ Navy foncé pour backgrounds  
✅ Responsive mobile-first  

### Navigation
✅ Menu sticky avec backdrop blur  
✅ Menu hamburger mobile  
✅ Active states  
✅ CTAs visibles partout  

### Blog
✅ 6 articles complets  
✅ Filtrage par catégorie  
✅ Search  
✅ Newsletter signup  
✅ Pages détaillées  

### Admin
✅ Authentification  
✅ Dashboard avec stats  
✅ Gestion CRUD articles  
✅ Paramètres  
✅ Sidebar responsive  

---

## 🎯 Prochaines Étapes (Optionnel)

### Backend à implémenter
- [ ] API REST (Node.js / Python)
- [ ] Base de données (PostgreSQL / MongoDB)
- [ ] Authentification JWT
- [ ] Upload de fichiers
- [ ] Envoi d'emails

### Features supplémentaires
- [ ] CMS headless (Strapi, Contentful)
- [ ] Analytics (Google Analytics)
- [ ] SEO optimization
- [ ] Multi-langue (FR/AR/EN)
- [ ] PWA / Service Worker

---

## 📞 Contact

**Email** : contact@breedgital.com  
**Admin** : admin@breedgital.com  
**Localisation** : Alger, Algérie  

---

## 📚 Documentation

| Fichier | Description |
|---------|-------------|
| `README.md` | Documentation complète |
| `ADMIN_GUIDE.md` | Guide de l'espace admin |
| `OVERVIEW.md` | Vue d'ensemble du projet |
| `TEST_GUIDE.md` | Guide de test détaillé |
| `QUICK_START.md` | Ce fichier (démarrage rapide) |

---

## ✨ Commandes Utiles

```bash
# Installer les dépendances
pnpm install

# Lancer le dev server (déjà en cours dans Figma Make)
# La preview est visible dans l'interface

# Lire un fichier
cat src/app/pages/Home.tsx

# Lister les fichiers
ls -la src/app/pages/

# Chercher du code
grep -r "BREEDGITAL" src/
```

---

## 🎉 Résumé

**Application complète créée avec succès !**

✅ 7 pages publiques + 4 pages admin  
✅ 6 articles de blog détaillés  
✅ Design moderne et responsive  
✅ Navigation fluide  
✅ Espace admin fonctionnel  
✅ Prêt pour la production (après connexion backend)  

**L'application BREEDGITAL est opérationnelle ! 🚀**

---

*Créé avec ❤️ pour BREEDGITAL - Bureau d'études · Consulting IT · Alger*
