# 🧪 Guide de Test BREEDGITAL

## Navigation rapide pour tester l'application

### 📱 Pages Publiques

#### 1. Page d'Accueil
```
URL: /
```
**À tester :**
- ✅ Hero avec anneaux animés
- ✅ 4 services interactifs (hover effects)
- ✅ Section méthodologie (4 étapes)
- ✅ Équipe (2 co-fondateurs)
- ✅ Statistiques
- ✅ CTAs "Demander un devis" → /contact
- ✅ CTA "Rejoignez-nous" → /careers

#### 2. Page Services
```
URL: /services
```
**À tester :**
- ✅ 4 services détaillés avec icônes
- ✅ Tabs interactifs (cliquer sur chaque service)
- ✅ Technologies utilisées
- ✅ Formulaire de contact

#### 3. Page Produits
```
URL: /products
```
**À tester :**
- ✅ Présentation des solutions
- ✅ Features
- ✅ CTA "Demander une démo"

#### 4. Page À propos
```
URL: /about
```
**À tester :**
- ✅ Histoire de l'entreprise
- ✅ Mission et valeurs
- ✅ Présentation de l'équipe
- ✅ Localisation à Alger

#### 5. Page Contact
```
URL: /contact
```
**À tester :**
- ✅ Formulaire de contact (4 champs)
- ✅ Validation du formulaire
- ✅ Coordonnées affichées
- ✅ Bouton "Envoyer" (simule l'envoi)

#### 6. Page Carrières
```
URL: /careers
```
**À tester :**
- ✅ Liste des offres d'emploi
- ✅ Formulaire de candidature
- ✅ Upload de CV (simulé)
- ✅ Avantages de l'entreprise

#### 7. Page Blog
```
URL: /blog
```
**À tester :**
- ✅ 6 articles affichés
- ✅ Filtres par catégorie (Tous, IA, Data, Développement, Transformation Digitale)
- ✅ Search bar (taper "IA" ou "Data")
- ✅ Newsletter signup
- ✅ Clic sur un article → redirection vers détail

#### 8. Page Article
```
URLs à tester:
/blog/ai-business
/blog/data-analytics
/blog/web-trends
/blog/ml-guide
/blog/digital-transformation
/blog/web-security
```
**À tester :**
- ✅ Image hero Unsplash
- ✅ Bouton "Retour au blog"
- ✅ Contenu riche (titres, listes, paragraphes)
- ✅ Badge de catégorie
- ✅ Metadata (auteur, date, temps de lecture)
- ✅ Bouton "Sauvegarder" (toggle active/inactive)
- ✅ Bouton "Partager"
- ✅ Tags en bas
- ✅ Biographie de l'auteur
- ✅ CTA "Demander un devis"

---

### 🔐 Espace Administrateur

#### 1. Connexion Admin
```
URL: /admin/login
Ou: Cliquer sur "Admin" dans le footer (lien discret)
```
**Identifiants :**
```
Email: admin@breedgital.com
Mot de passe: admin123
```

**À tester :**
- ✅ Formulaire de connexion
- ✅ Validation des champs
- ✅ Message d'erreur si mauvais identifiants
- ✅ Redirection vers /admin/dashboard après connexion
- ✅ Lien "Retour au site"

#### 2. Dashboard Admin
```
URL: /admin/dashboard
(Nécessite d'être connecté)
```
**À tester :**
- ✅ 4 cartes de statistiques avec couleurs
- ✅ Liste des articles récents (3 derniers)
- ✅ Fil d'activité (4 dernières actions)
- ✅ Navigation sidebar (Desktop)
- ✅ Menu hamburger (Mobile)

#### 3. Gestion des Articles
```
URL: /admin/articles
```
**À tester :**
- ✅ Liste de 6 articles dans un tableau
- ✅ Colonnes : Titre, Catégorie, Date, Statut, Vues, Actions
- ✅ Search bar (taper "IA" ou "Data")
- ✅ Filtres par catégorie (boutons)
- ✅ Bouton "Nouvel article" (ouvre modal)
- ✅ Icône "Modifier" (ouvre modal avec données pré-remplies)
- ✅ Icône "Supprimer" (demande confirmation)
- ✅ Modal créer/éditer :
  - Champ titre
  - Select catégorie
  - Textarea contenu
  - Boutons "Annuler" / "Publier"

#### 4. Paramètres
```
URL: /admin/settings
```
**À tester :**
- ✅ Section "Informations du site" (3 champs)
- ✅ Section "Configuration Email" (2 champs)
- ✅ Section "Sécurité" (2 champs password)
- ✅ Section "Notifications" (3 checkboxes)
- ✅ Section "Apparence" (4 couleurs sélectionnables)
- ✅ Bouton "Enregistrer les modifications"
- ✅ Message de confirmation après enregistrement

#### 5. Déconnexion
```
Bouton dans la sidebar
```
**À tester :**
- ✅ Clic sur "Déconnexion"
- ✅ Redirection vers /admin/login
- ✅ Impossible d'accéder à /admin/dashboard sans connexion

---

### 🎨 Design & Responsive

#### Navigation
**Desktop :**
- ✅ Navbar sticky
- ✅ Logo BREEDGITAL avec dégradé
- ✅ 6 liens de navigation
- ✅ 2 CTAs (Demander un devis, Rejoignez-nous)

**Mobile :**
- ✅ Menu hamburger
- ✅ Menu slide-in
- ✅ Logo réduit
- ✅ Navigation verticale
- ✅ CTAs empilés

#### Footer
**Sections :**
- ✅ Logo + description
- ✅ Navigation (4 liens)
- ✅ Services (4 liens)
- ✅ Contact (adresse, email, téléphone)
- ✅ Réseaux sociaux
- ✅ Copyright
- ✅ Lien "Admin" discret

#### Breakpoints à tester
```
Mobile: 320px - 640px
Tablet: 641px - 1024px
Desktop: 1025px+
```

---

### ✨ Interactions & Animations

#### Hover Effects
- ✅ Navigation links (changement de couleur)
- ✅ Boutons CTAs (brightness + shadow)
- ✅ Cards de blog (shadow + translate-y)
- ✅ Cards de services (scale + shadow)
- ✅ Footer links (changement de couleur)

#### Transitions
- ✅ Menu mobile (slide-in/out)
- ✅ Modals admin (fade + scale)
- ✅ Tabs services (smooth switch)
- ✅ Form inputs (border color on focus)

#### Formulaires
- ✅ Validation en temps réel
- ✅ Messages d'erreur
- ✅ États désactivés (loading)
- ✅ Messages de succès

---

### 🧭 Parcours Utilisateur Complets

#### Parcours 1 : Visiteur cherchant un service
```
1. / (Accueil) → Voir les services
2. /services → Lire les détails
3. Clic sur "Demander un devis"
4. /contact → Remplir le formulaire
5. Soumettre → Message de confirmation
```

#### Parcours 2 : Lecteur du blog
```
1. / (Accueil) → Clic "Blog" dans le menu
2. /blog → Filtrer par catégorie "IA"
3. Clic sur un article
4. /blog/ai-business → Lire l'article
5. Clic "Demander un devis"
6. /contact → Formulaire de contact
```

#### Parcours 3 : Candidat
```
1. / (Accueil) → Clic "Rejoignez-nous"
2. /careers → Voir les offres
3. Clic "Postuler" sur une offre
4. Remplir le formulaire de candidature
5. Upload CV (simulé)
6. Soumettre → Message de confirmation
```

#### Parcours 4 : Admin gérant le blog
```
1. /admin/login → Se connecter
2. /admin/dashboard → Vue d'ensemble
3. /admin/articles → Gérer les articles
4. Clic "Nouvel article"
5. Remplir le formulaire
6. Publier → Voir dans la liste
7. Clic "Modifier" → Éditer
8. Clic "Supprimer" → Confirmer
9. /admin/settings → Modifier paramètres
10. Déconnexion
```

---

### 🔍 Checklist de Vérification

#### Design
- [ ] Logo dégradé teal-purple visible partout
- [ ] Couleur coral (#FF5C35) pour tous les CTAs
- [ ] Navy (#080D2A) pour backgrounds sombres
- [ ] Typographie Montserrat pour titres
- [ ] Typographie Inter pour corps de texte
- [ ] Bordures arrondies (rounded-xl, rounded-2xl)
- [ ] Ombres subtiles sur hover

#### Navigation
- [ ] Toutes les pages sont accessibles
- [ ] Les liens actifs sont mis en évidence
- [ ] Menu mobile fonctionne
- [ ] Retour en arrière fonctionne (navigateur)
- [ ] Footer présent sur toutes les pages

#### Blog
- [ ] 6 articles listés sur /blog
- [ ] Filtres fonctionnent
- [ ] Search fonctionne
- [ ] Chaque article a une page détaillée
- [ ] Images Unsplash chargent
- [ ] Boutons partage/sauvegarde fonctionnent
- [ ] Newsletter signup fonctionne

#### Admin
- [ ] Connexion fonctionne
- [ ] Protection des routes active
- [ ] Dashboard affiche stats
- [ ] Liste articles correcte
- [ ] CRUD articles fonctionne
- [ ] Paramètres modifiables
- [ ] Déconnexion fonctionne
- [ ] Redirection après logout

#### Responsive
- [ ] Mobile (320px-640px) OK
- [ ] Tablet (641px-1024px) OK
- [ ] Desktop (1025px+) OK
- [ ] Pas de débordement horizontal
- [ ] Textes lisibles
- [ ] Boutons cliquables
- [ ] Images adaptatives

#### Performance
- [ ] Pas d'erreurs console
- [ ] Images chargent
- [ ] Navigation fluide
- [ ] Animations smooth
- [ ] Pas de lag

---

### 🐛 Problèmes connus

#### Actuellement non implémenté
- ❌ Backend (API REST)
- ❌ Base de données
- ❌ Vraie authentification (JWT)
- ❌ Upload de fichiers réel
- ❌ Envoi d'emails
- ❌ Paiements
- ❌ Analytics

#### Limitations
- Les articles sont en dur dans le code
- L'auth utilise localStorage (pas sécurisé pour prod)
- Les formulaires ne soumettent pas réellement
- Les images viennent d'Unsplash (pas hébergées)
- Pas de pagination sur le blog
- Pas de commentaires sur les articles

---

### ✅ Test Rapide (5 minutes)

```bash
# 1. Page d'accueil
→ / 
→ Scroll vers le bas
→ Clic "Demander un devis"

# 2. Blog
→ /blog
→ Filtrer par "IA"
→ Clic sur premier article
→ Lire l'article
→ Retour au blog

# 3. Admin
→ Clic "Admin" dans footer
→ Login avec admin@breedgital.com / admin123
→ Voir Dashboard
→ Clic "Articles"
→ Clic "Modifier" sur un article
→ Fermer modal
→ Déconnexion
```

---

### 📊 URLs de Test

```
Public:
http://localhost:5173/
http://localhost:5173/services
http://localhost:5173/products
http://localhost:5173/about
http://localhost:5173/contact
http://localhost:5173/careers
http://localhost:5173/blog
http://localhost:5173/blog/ai-business
http://localhost:5173/blog/data-analytics
http://localhost:5173/blog/web-trends

Admin:
http://localhost:5173/admin/login
http://localhost:5173/admin/dashboard
http://localhost:5173/admin/articles
http://localhost:5173/admin/settings
```

---

## 🎉 L'application est prête !

Tous les composants sont en place et fonctionnels. L'application BREEDGITAL est complète avec :
- ✅ 7 pages publiques
- ✅ 6 articles de blog détaillés
- ✅ Espace admin complet
- ✅ Design moderne et responsive
- ✅ Navigation fluide

**Bon test ! 🚀**
