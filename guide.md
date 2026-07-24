# ✅ ClearDay

> **Simple. Fast. Productive.**

ClearDay est une application mobile de gestion de tâches développée avec **React Native** et **Expo**.

L'objectif est de proposer une expérience moderne, rapide et intuitive permettant de gérer ses tâches quotidiennes sans fonctionnalités inutiles.

---

# 🎯 Objectif du projet

Créer une application Todo moderne permettant de :

- Ajouter des tâches
- Organiser sa journée
- Prioriser son travail
- Retrouver rapidement ses tâches
- Suivre sa progression

Le projet est pensé comme un **MVP** réalisable lors d'un hackathon.

---

# ✨ Fonctionnalités

## 📋 Gestion des tâches

- Ajouter une tâche
- Modifier une tâche
- Supprimer une tâche
- Marquer comme terminée
- Restaurer une tâche

---

## ⭐ Priorité

Chaque tâche possède une priorité.

- 🔴 Haute
- 🟠 Moyenne
- 🟢 Faible

---

## 📅 Date limite

Une tâche peut posséder :

- une date
- une heure

Les tâches arrivant bientôt sont mises en avant.

---

## 📂 Catégories

Créer des catégories :

- Travail
- Personnel
- Études
- Sport
- Shopping
- Autres

---

## 🔍 Recherche

Recherche instantanée par :

- titre
- catégorie

---

## 🗂️ Filtres

Afficher uniquement :

- Toutes
- Aujourd'hui
- En retard
- Terminées
- Non terminées

---

## ❤️ Favoris

Possibilité d'épingler une tâche importante.

---

## 🌙 Mode sombre

Support :

- Light
- Dark
- System

---

## 📊 Tableau de bord

Affichage de statistiques simples :

- Nombre total de tâches
- Tâches terminées
- Tâches restantes
- Progression (%)

---

## 🔔 Notifications (Bonus)

Notification avant la date limite.

Exemple :

> Votre tâche "Finir le projet" arrive à échéance dans 30 minutes.

---

# 📱 Écrans

## Splash Screen

- Logo
- Nom de l'application

---

## Accueil

Affiche :

- Progression
- Tâches du jour
- Bouton Ajouter

---

## Ajouter une tâche

Formulaire :

- Titre
- Description
- Catégorie
- Priorité
- Date
- Heure

---

## Détail d'une tâche

- Modifier
- Supprimer
- Marquer terminée

---

## Historique

Liste des tâches terminées.

---

## Paramètres

- Mode sombre
- Notifications
- À propos

---

# 🚀 Stack technique

## Framework

- React Native
- Expo
- TypeScript

---

## Navigation

- Expo Router

---

## UI

- NativeWind (Tailwind CSS)
- React Native Reanimated
- React Native Gesture Handler

---

## Gestion d'état

- Zustand

---

## Formulaires

- React Hook Form
- Zod

---

## Base de données locale

- Expo SQLite

ou (MVP)

- AsyncStorage

---

## Notifications

- Expo Notifications

---

## Dates

- date-fns

---

## Icônes

- Lucide React Native

---

## Animations

- React Native Reanimated

---

## Qualité de code

- ESLint
- Prettier
- TypeScript Strict Mode

---

# 📂 Architecture

```
src/
│
├── app/
│
├── assets/
│
├── components/
│   ├── ui/
│   ├── cards/
│   ├── buttons/
│   └── inputs/
│
├── hooks/
│
├── services/
│
├── store/
│
├── types/
│
├── utils/
│
└── constants/
```

---

# 📦 Structure d'une tâche

```ts
type Priority = "low" | "medium" | "high";

type Category =
  | "work"
  | "personal"
  | "study"
  | "sport"
  | "shopping"
  | "other";

type Task = {
  id: string;
  title: string;
  description?: string;

  priority: Priority;
  category: Category;

  completed: boolean;
  favorite: boolean;

  createdAt: Date;
  dueDate?: Date;
};
```

---

# 🎨 Palette

## Light

```
Primary : #3B82F6
Success : #22C55E
Warning : #F59E0B
Danger  : #EF4444

Background : #F8FAFC
Card       : #FFFFFF
Text       : #0F172A
```

---

## Dark

```
Background : #0F172A
Card       : #1E293B
Text       : #F8FAFC
```

---

# 🛣️ Roadmap

## MVP (Hackathon)

- [ ] Ajouter une tâche
- [ ] Modifier une tâche
- [ ] Supprimer une tâche
- [ ] Marquer terminée
- [ ] Liste des tâches
- [ ] Priorité
- [ ] Catégories
- [ ] Stockage local
- [ ] Recherche
- [ ] Filtres
- [ ] Statistiques

---

## V1

- [ ] Notifications
- [ ] Mode sombre
- [ ] Favoris
- [ ] Animations

---

## V2

- [ ] Synchronisation Cloud
- [ ] Authentification
- [ ] Partage de listes
- [ ] Collaboration
- [ ] Widgets iOS & Android
- [ ] Sauvegarde automatique
- [ ] Répétition des tâches
- [ ] Calendrier
- [ ] Drag & Drop
- [ ] Sous-tâches

---

# 🎯 Objectifs techniques

Ce projet permet de pratiquer :

- React Native
- Expo
- Navigation
- TypeScript
- Gestion d'état
- Stockage local
- Formulaires
- Validation
- Design responsive
- Architecture de projet
- Animations
- Notifications

---

# 📜 Licence

Projet réalisé dans le cadre d'un hackathon afin de pratiquer le développement mobile avec React Native et Expo.