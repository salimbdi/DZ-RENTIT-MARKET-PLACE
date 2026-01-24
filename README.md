# DZ-RENTIT

DZ-RENTIT est un site web de location d’objets entre individus.  
Il permet aux utilisateurs de proposer des objets à la location, de louer ceux des autres utilisateurs et de gérer l’ensemble des transactions de manière sécurisée et intuitive.

Ce projet a été réalisé dans le cadre d’un **projet universitaire (1CS)**.

---

## 🎯 Objectif du projet

L’objectif principal de DZ-RENTIT est de faciliter la location d’objets entre particuliers tout en garantissant :
- la sécurité des transactions,
- la traçabilité des locations,
- la confiance entre les utilisateurs,
- une expérience utilisateur simple et fluide.

---

## 👥 Types d’utilisateurs

### Utilisateur
- Inscription et authentification via **Google (Email)**
- Consultation des objets disponibles
- Ajout d’objets à louer
- Location d’objets
- Accès au panier
- Consultation de l’historique des locations
- Gestion du profil (photo, bio, localisation, nom, adresse, email)
- Publication de commentaires visibles sur la page d’accueil

### Administrateur
- Visualisation de tous les membres de la plateforme
- Ajout et suppression de membres
- Gestion des locations
- Confirmation des paiements via **scan de code QR** lors du retour des objets
- Traçabilité des locations (utilisateur, durée, date de retour)
- Gestion des litiges (objet cassé, fissuré, retard, etc.)
- Garantie de la sécurité des objets et des transactions

---

## 💳 Système de paiement

DZ-RENTIT intègre un **système de paiement réel**.  
La confirmation du paiement est assurée lors du retour de l’objet grâce à un **code QR**, scanné par l’administrateur, garantissant une preuve fiable de la location et de la restitution.

---

## 🛠️ Technologies utilisées

### Frontend
- HTML
- CSS
- JavaScript
- React.js

### Backend
- Node.js

### Base de données
- PostgreSQL

### Autres outils
- Authentification Google (Email)
- Figma (UI/UX)
- Git & GitHub (gestion de version)

---

## ⚙️ Installation et exécution du projet

### Prérequis
Avant de lancer le projet, assurez-vous d’avoir installé :
- Node.js
- PostgreSQL
- Git
- Un navigateur web

### Étapes d’installation

1. Cloner le dépôt GitHub :
```bash
git clone https://github.com/DZ-RENTIT/team-project-PROJET_GL.git
```

2. Accéder au dossier du projet :
```bash
cd team-project-PROJET_GL
```

3. Installer les dépendances :
```bash
npm install
```

4. Configurer la base de données PostgreSQL :

  - Créer une base de données PostgreSQL

  - Importer le schéma SQL si disponible

  - Configurer les informations de connexion dans le fichier d’environnement (.env)

 5. Lancer le serveur :
```bash
npm start
```
 6. Accéder à l’application via le navigateur :
```bash
http://localhost:3000
```
---

📁 Architecture du projet
```pgsql
team-project-PROJET_GL/
│
├── frontend/
│   ├── components/
│   ├── pages/
│   └── assets/
│
├── backend/
│   ├── routes/
│   ├── controllers/
│   └── models/
│
├── database/
│   └── schema.sql
│
├── .env
└── README.md
```
---
👨‍👩‍👧‍👦 Équipe du projet

 - Salim Bdirina

 - Agnès Mouaici

 - Melek Allal

 - Abdelhak Mohamed Lakas

 - Dhia Mohamed Laghrour

---
🚀 Perspectives d’évolution

 - Système de notation et d’évaluation des utilisateurs

 - Notifications en temps réel

 - Optimisation du système de paiement

 - Amélioration de la gestion des litiges

 - Ajout d’une application mobile

  
