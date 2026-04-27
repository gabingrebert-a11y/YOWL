# ♟️ Prototype MVP - Chess Forum

Ce dossier contient la version **Prototype** de notre MVP. L'architecture est divisée en deux dossiers principaux pour assurer une séparation claire entre la logique serveur et l'interface utilisateur.

<br>

---

<br>

## 📂 Structure du Projet

<br>

### 1. Backend (`/backend`)
Ce dossier gère toute la partie serveur et persistance des données :
* **Base de données** : Configuration **PostgreSQL** pour le stockage des utilisateurs et des messages.
* **Routes API** : Définition des points d'accès (endpoints) pour la communication avec le frontend (Login, Register, Posts, etc.).

<br>

### 2. Frontend (`/frontend`)
Ce dossier contient l'interface utilisateur développée avec **React** :
* **Vite** : Utilisé comme outil de build pour des performances optimales.
* **Composants (.jsx)** : Ensemble des fichiers gérant la structure des pages et les fenêtres surgissantes (**popups**).

<br>
<br>

## 🚀 Lancement Rapide

Le projet est entièrement conteneurisé. Pour lancer l'application, placez-vous à la racine (là où se trouve le fichier `docker-compose.yml`) et exécutez :

<br>

```bash
docker compose up --build
