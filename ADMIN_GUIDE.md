# 🔐 Guide de l'Espace Administrateur BREEDGITAL

## Accès à l'Admin

### URL de connexion
```
/admin/login
```

Ou cliquez sur le lien "Admin" discret dans le footer du site.

### Identifiants de Démonstration
```
Email : admin@breedgital.com
Mot de passe : admin123
```

> ⚠️ **Important** : Ces identifiants sont pour la démo uniquement. En production, changez-les immédiatement et mettez en place une vraie authentification sécurisée.

## 📊 Dashboard

### Vue d'ensemble
Le tableau de bord vous donne un aperçu rapide de :
- **Articles publiés** : Nombre total et nouveaux ce mois
- **Vues totales** : Trafic du blog
- **Commentaires** : Engagement des lecteurs
- **Taux d'engagement** : Métrique de performance

### Sections du Dashboard
1. **Statistiques** : 4 cartes avec métriques clés
2. **Articles récents** : Liste des derniers articles avec statut
3. **Activité récente** : Fil d'activité du site

## 📝 Gestion des Articles

### Accéder à la gestion
Cliquez sur "Articles" dans la sidebar ou allez à `/admin/articles`

### Fonctionnalités

#### Filtrer les articles
- **Par recherche** : Tapez dans la barre de recherche
- **Par catégorie** : Cliquez sur les badges de catégories
  - Tous
  - IA
  - Data
  - Développement
  - Transformation Digitale

#### Créer un nouvel article
1. Cliquez sur "Nouvel article" (bouton orange en haut à droite)
2. Remplissez le formulaire :
   - **Titre** : Titre accrocheur de l'article
   - **Catégorie** : Choisissez parmi les 4 catégories
   - **Contenu** : Corps de l'article (HTML supporté)
3. Cliquez sur "Publier" ou "Enregistrer en brouillon"

#### Modifier un article
1. Trouvez l'article dans la liste
2. Cliquez sur l'icône crayon (✏️)
3. Modifiez les champs souhaités
4. Enregistrez

#### Supprimer un article
1. Trouvez l'article dans la liste
2. Cliquez sur l'icône corbeille (🗑️)
3. Confirmez la suppression

### Structure d'un Article

```typescript
{
  id: number,
  title: string,
  category: "IA" | "Data" | "Développement" | "Transformation Digitale",
  date: string,
  status: "Publié" | "Brouillon",
  views: number,
  slug: string,
  author: string,
  image: string,
  content: string (HTML),
  tags: string[]
}
```

### Statuts d'article
- **Publié** : Visible sur le blog public
- **Brouillon** : Sauvegardé mais non visible

## ⚙️ Paramètres

### Accéder aux paramètres
Cliquez sur "Paramètres" dans la sidebar ou allez à `/admin/settings`

### Sections disponibles

#### 1. Informations du site
- **Nom du site** : BREEDGITAL
- **Description** : Pitch de l'entreprise
- **URL** : URL du site web

#### 2. Configuration Email
- **Email de contact** : contact@breedgital.com
- **Email administrateur** : admin@breedgital.com

#### 3. Sécurité
- **Changer le mot de passe** : Nouvelle sécurité d'accès
- Remplissez les deux champs (nouveau + confirmation)

#### 4. Notifications
Activez/désactivez les notifications pour :
- ✅ Nouveaux commentaires
- ✅ Nouveaux articles publiés
- ⬜ Rapports hebdomadaires

#### 5. Apparence
- **Couleur principale** : Choisissez parmi 4 couleurs prédéfinies
  - Coral (#FF5C35) - par défaut
  - Teal (#4FC3F7)
  - Purple (#9B59B6)
  - Green (#2ECC71)

### Enregistrer les modifications
Cliquez sur "Enregistrer les modifications" en bas de page.
Un message de confirmation apparaîtra en haut.

## 🚀 Navigation

### Sidebar (Desktop)
- Logo BREEDGITAL (cliquable → retour au site)
- Tableau de bord
- Articles
- Paramètres
- Déconnexion

### Menu Mobile
Cliquez sur l'icône hamburger (☰) pour ouvrir la sidebar mobile.

### Top Bar
- Titre de la page actuelle
- Avatar et informations admin
- Menu hamburger (mobile uniquement)

## 🔒 Sécurité & Bonnes Pratiques

### Actuellement (Démo)
- Authentification via localStorage
- Identifiants en dur
- Pas de backend

### Pour la Production

#### 1. Backend Sécurisé
```javascript
// Exemple avec Supabase
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  'YOUR_SUPABASE_URL',
  'YOUR_SUPABASE_KEY'
)

// Login
const { data, error } = await supabase.auth.signInWithPassword({
  email: 'admin@breedgital.com',
  password: 'secure_password'
})
```

#### 2. Variables d'Environnement
```bash
# .env
VITE_SUPABASE_URL=your-url
VITE_SUPABASE_ANON_KEY=your-key
```

#### 3. JWT Tokens
- Stockez les tokens de manière sécurisée
- Rafraîchissez automatiquement
- Validez côté serveur

#### 4. Rôles & Permissions
```typescript
enum Role {
  ADMIN = 'admin',
  EDITOR = 'editor',
  VIEWER = 'viewer'
}

// Vérifiez les permissions avant chaque action
if (user.role !== Role.ADMIN) {
  throw new Error('Unauthorized')
}
```

#### 5. Protection des Routes
```typescript
// ProtectedRoute.tsx
function ProtectedRoute({ children }) {
  const isAuthenticated = checkAuth()
  
  if (!isAuthenticated) {
    return <Navigate to="/admin/login" />
  }
  
  return children
}
```

#### 6. Audit Log
Tracez toutes les actions admin :
```typescript
{
  timestamp: '2026-05-07T10:30:00Z',
  user: 'admin@breedgital.com',
  action: 'DELETE_ARTICLE',
  resource: 'article-123',
  ip: '192.168.1.1'
}
```

## 📚 Intégrations Recommandées

### CMS Headless
Pour gérer le contenu dynamiquement :

#### Strapi (Open Source)
```bash
npx create-strapi-app backend
```

#### Contentful (Cloud)
```javascript
const client = contentful.createClient({
  space: 'your-space-id',
  accessToken: 'your-token'
})
```

### Base de Données
Pour stocker les articles :

#### Supabase (PostgreSQL)
```sql
CREATE TABLE articles (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  category TEXT NOT NULL,
  content TEXT,
  status TEXT DEFAULT 'draft',
  author_id UUID REFERENCES auth.users,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### Firebase Firestore
```javascript
const db = getFirestore()

await addDoc(collection(db, 'articles'), {
  title: 'New Article',
  category: 'IA',
  status: 'published',
  createdAt: serverTimestamp()
})
```

### Upload d'Images
Pour gérer les images des articles :

#### Cloudinary
```javascript
const uploadWidget = cloudinary.createUploadWidget(
  { cloudName: 'breedgital', uploadPreset: 'articles' },
  (error, result) => {
    if (result.event === 'success') {
      console.log(result.info.secure_url)
    }
  }
)
```

#### Supabase Storage
```javascript
const { data, error } = await supabase.storage
  .from('articles')
  .upload('public/image.jpg', file)
```

## 🐛 Dépannage

### Problème de connexion
- Vérifiez les identifiants (maj/min)
- Videz le cache du navigateur
- Vérifiez que JavaScript est activé

### Articles non affichés
- Vérifiez que le statut est "Publié"
- Vérifiez le slug de l'article
- Rechargez la page

### Modifications non enregistrées
- Vérifiez votre connexion internet
- Vérifiez la console pour les erreurs
- Réessayez après rafraîchissement

## 📞 Support

Pour toute question ou problème :
- **Email** : admin@breedgital.com
- **Documentation** : Lisez le README.md
- **Code** : Consultez les fichiers dans `src/app/pages/admin/`

## 🎯 Roadmap

### Prochaines fonctionnalités
- [ ] Éditeur WYSIWYG pour les articles
- [ ] Upload d'images
- [ ] Gestion des médias
- [ ] Statistiques avancées (Google Analytics)
- [ ] Commentaires modérables
- [ ] SEO management
- [ ] Multi-langue
- [ ] Gestion des utilisateurs
- [ ] Rôles et permissions
- [ ] API REST pour mobile app

---

**Guide mis à jour le 7 Mai 2026** | BREEDGITAL Admin v1.0
