# Escape404 - Frontend Angular

> Application frontend pour le jeu d'évasion numérique Escape404 développée avec Angular 19.2.0

## 📋 Table des matières

- [Vue d'ensemble](#-vue-densemble)
- [Architecture](#-architecture)
- [Installation](#-installation)
- [Développement](#-développement)
- [Structure du projet](#-structure-du-projet)
- [Fonctionnalités](#-fonctionnalités)
- [API](#-api)
- [Tests](#-tests)
- [Déploiement](#-déploiement)

## 🎯 Vue d'ensemble

L'application frontend Escape404 est une **Single Page Application (SPA)** développée avec Angular qui permet aux utilisateurs de jouer à des jeux d'évasion numériques. L'interface propose une expérience utilisateur fluide avec navigation entre différentes énigmes et types de puzzles.

### Fonctionnalités principales

- 🔐 **Authentification simple** : Saisie de pseudo pour débuter
- 🎮 **Sélection de parcours** : Choix parmi plusieurs scénarios disponibles
- 🧩 **Types d'énigmes multiples** : QCM, saisie de texte, questions booléennes
- 📊 **Suivi de progression** : Navigation entre énigmes avec logique de routing
- 🏆 **Écran de résultats** : Affichage du score et possibilité de rejouer

## 🏗 Architecture

### Technologies utilisées

- **Framework** : Angular 19.2.0
- **Language** : TypeScript 5.7.2
- **Styles** : SCSS avec thème personnalisé
- **HTTP Client** : Angular HttpClient pour communication REST
- **Routing** : Angular Router pour navigation SPA
- **Forms** : Angular Reactive Forms avec validation personnalisée

### Patterns architecturaux

- **Standalone Components** : Architecture moderne sans modules NgRx
- **Service-based State** : Gestion d'état via services injectables
- **Reactive Programming** : Observables RxJS pour gestion asynchrone
- **Dependency Injection** : Injection de services via constructeurs

## 🚀 Installation

### Prérequis

- Node.js 18+ et npm
- Angular CLI 19.2.15 installé globalement
- Backend Escape404 démarré sur localhost:8080

### Installation des dépendances

```bash
# Installer les dépendances
npm install

# Vérifier l'installation d'Angular CLI
ng version
```

## 💻 Développement

### Serveur de développement

```bash
# Démarrer le serveur de développement
npm start
# ou
ng serve

# L'application sera disponible sur http://localhost:4200
```

### Scripts disponibles

```bash
npm start          # Démarre le serveur de développement (ng serve)
npm run build      # Build de production (ng build)
npm run watch      # Build en mode surveillance (ng build --watch)
npm test           # Exécution des tests unitaires (ng test)
```

### Configuration environnement

L'application communique avec le backend via l'URL de base configurée dans les services :
- **Backend URL** : `http://localhost:8080`
- **Frontend URL** : `http://localhost:4200`

## 📂 Structure du projet

```
src/
├── app/
│   ├── models/                    # Interfaces TypeScript
│   │   ├── user.model.ts         # Modèle utilisateur
│   │   ├── puzzle.model.ts       # Modèle énigme
│   │   └── parcours.model.ts     # Modèle parcours
│   ├── pages/                     # Composants de pages
│   │   ├── accueil/              # Page d'accueil
│   │   ├── pseudo/               # Sélection utilisateur/parcours
│   │   ├── puzzle/               # Interface de jeu principale
│   │   └── resultats/            # Page de résultats
│   ├── services/                  # Services métier
│   │   ├── pseudo.service.ts     # Gestion état utilisateur
│   │   ├── puzzle.service.ts     # Logique énigmes et HTTP
│   │   └── parcours.service.ts   # Gestion parcours
│   ├── validators/                # Validateurs personnalisés
│   │   ├── pseudo.validator.ts   # Validation pseudo
│   │   ├── qcm.validator.ts      # Validation QCM
│   │   └── texte.validator.ts    # Validation texte
│   ├── app.component.ts          # Composant racine
│   ├── app.routes.ts             # Configuration routing
│   └── app.config.ts             # Configuration application
├── assets/                        # Ressources statiques
│   └── fonts/                    # Polices personnalisées
├── styles.scss                   # Styles globaux
└── main.ts                      # Point d'entrée application
```

## ⚙️ Fonctionnalités

### Flux de navigation

1. **Page d'accueil** (`/accueil`) : Interface de bienvenue
2. **Sélection** (`/pseudo`) : Saisie pseudo + choix du parcours
3. **Jeu** (`/puzzle`) : Interface principale avec énigmes
4. **Résultats** (`/resultats`) : Écran de fin avec score

### Types d'énigmes supportées

#### 🔘 QCM (Questions à Choix Multiples)
- Affichage de choix sous forme de boutons radio
- Validation de la réponse sélectionnée
- Routing vers l'énigme suivante selon la réponse

#### ✏️ Texte libre
- Champ de saisie pour réponse textuelle
- Validation avec critères personnalisables
- Comparaison exacte ou pattern matching

#### ☑️ Booléenne (Vrai/Faux)
- Choix binaire avec boutons dédiés
- Logique de routing selon true/false
- Interface simplifiée

### Système de routing des énigmes

Les énigmes utilisent un système de **routing basé sur les réponses** :

```typescript
// Exemple de route dans une énigme
route: {
  "bonne_reponse": "puzzle_suivant_id",
  "mauvaise_reponse": "puzzle_echec_id",
  "*": "puzzle_par_defaut_id"  // Wildcard
}
```

**Conditions de fin** :
- `end_win` : Victoire du joueur
- `end_lose` : Échec du joueur

## 🌐 API

### Communication avec le backend

L'application communique avec le backend Spring Boot via les endpoints suivants :

| Endpoint | Méthode | Description |
|----------|---------|-------------|
| `/parcours` | GET | Récupère la liste des parcours disponibles |
| `/puzzles/parcours/{id}` | GET | Récupère les énigmes d'un parcours |
| `/puzzles/image/{parcoursId}/{filename}` | GET | Sert les images des énigmes |

### Modèles de données

#### Utilisateur
```typescript
interface User {
  idUser: number;
  pseudo: string;
  resultat: string;
}
```

#### Énigme
```typescript
interface Puzzle {
  id: string;
  type: 'qcm' | 'text' | 'boolean';
  prompt: string;
  image: string;
  route: Map<string, string>;
  choices?: string[];  // Pour QCM uniquement
  idParcours: string;
}
```

#### Parcours
```typescript
interface Parcours {
  id: string;
  title: string;
  author: string;
  start: string;  // ID de l'énigme de départ
}
```

## 🧪 Tests

### Tests unitaires

```bash
# Exécuter tous les tests
npm test

# Tests en mode surveillance
ng test --watch

# Tests avec couverture
ng test --code-coverage
```

**Framework de tests** :
- **Jasmine** : Framework de tests
- **Karma** : Test runner
- **Angular Testing Utilities** : Utilitaires Angular pour tests

### Structure des tests

- Tests de composants avec `ComponentFixture`
- Tests de services avec injection de dépendances
- Mocking des appels HTTP avec `HttpClientTestingModule`

## 🚀 Déploiement

### Build de production

```bash
# Créer un build optimisé
npm run build

# Les fichiers sont générés dans dist/escape404-front/
```

### Configuration production

Les builds de production incluent :
- Minification et optimisation du code
- Tree-shaking pour réduire la taille
- Lazy loading des modules
- Service Worker (si configuré)

### Déploiement sur serveur web

```bash
# Après le build, servir les fichiers statiques
# Exemple avec un serveur simple
npx http-server dist/escape404-front/ -p 4200
```

## 🎨 Thème et styles

### Design système

- **Couleurs** :
  - Background : `#02000D` (noir profond)
  - Accent : `#4AB9FF` (bleu cyan)
  - Texte : couleurs contrastées pour accessibilité

- **Polices** :
  - Principale : `Martian` (futuriste)
  - Code/Mono : `Cutive Mono`

- **Esthétique** : Thème rétro/arcade avec ambiance sci-fi

### Responsive design

- Interface adaptée mobile/desktop
- Flexbox et CSS Grid pour layouts
- Breakpoints standard pour différentes tailles d'écran

## 🔧 Développement avancé

### Ajout d'un nouveau type d'énigme

1. Étendre l'interface `Puzzle` avec le nouveau type
2. Ajouter la logique dans `PuzzleComponent`
3. Créer le validateur correspondant
4. Mettre à jour les templates HTML

### Extension des validators

```typescript
// Exemple de nouveau validateur
export function customValidator(control: AbstractControl): ValidationErrors | null {
  // Logique de validation
  return null; // ou { error: true }
}
```

## 📝 Notes de développement

### Bonnes pratiques suivies

- **Standalone Components** : Architecture moderne Angular
- **Type Safety** : TypeScript strict pour réduire les erreurs
- **Reactive Forms** : Validation robuste et UX optimale
- **Service Injection** : Séparation claire des responsabilités
- **Observable Pattern** : Gestion propre de l'asynchrone

### Limitations connues

- Pas de persistance de session (stateless)
- Gestion d'état simple sans NgRx
- Interface mono-utilisateur uniquement
- Pas de temps réel (WebSocket)

## 🤝 Intégration

### Avec le backend

L'application nécessite le backend Spring Boot démarré sur `localhost:8080` pour fonctionner. Les deux applications communiquent via REST avec CORS activé.

### Workflow de développement

1. Démarrer le backend : `./mvnw spring-boot:run`
2. Démarrer le frontend : `npm start`
3. Accéder à l'application : `http://localhost:4200`

---

**Auteurs** : Équipe de développement Escape404
**Version** : 1.0.0
**License** : Projet éducatif