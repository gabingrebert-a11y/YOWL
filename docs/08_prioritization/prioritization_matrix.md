# Matrice de Priorisation (Méthode MoSCoW)

Ce document présente la hiérarchisation des fonctionnalités pour le projet de plateforme d'échecs. L'objectif est de garantir un MVP (Produit Minimum Viable) fonctionnel tout en prévoyant les évolutions futures.

## 1. Must Have (Indispensable)
*Ce sont les fonctionnalités critiques. Sans elles, le produit ne remplit pas sa promesse de partage d'analyses.*

| Action / Fonctionnalité | Justification |
| :--- | :--- |
| **Création de post complet** | Inclut : titre, description, images et fichiers (PGN). C'est le cœur du service. |
| **Consultation des posts** | Permet d'accéder au contenu et de lire les analyses des autres membres. |
| **Interaction sociale de base** | Like/Dislike et commentaires. Crucial pour l'engagement de la communauté. |
| **Profil utilisateur complet** | Pseudo, ELO, ID Chess.com. Indispensable pour la crédibilité des conseils (besoin de Marc). |
| **Gestion du compte** | Déconnexion et suppression du compte (obligations légales et sécurité). |
| **Consultation profil auteur** | Pouvoir cliquer sur l'auteur d'un post/commentaire pour vérifier son niveau. |

## 2. Should Have (Important)
*Fonctionnalités à forte valeur ajoutée qui devraient être intégrées juste après le lancement du cœur du site.*

| Action / Fonctionnalité | Justification |
| :--- | :--- |
| **Recherche de sujets** | Permet de trouver des ouvertures ou des tactiques précises par mots-clés. |
| **Système de notifications** | Informe l'utilisateur quand il reçoit une réponse ou un like pour le faire revenir. |
| **Catégories Custom** | (Abonnements, Profil, Paramètres). Organise l'expérience utilisateur de façon fluide. |

## 3. Could Have (Souhaitable)
*Éléments "bonus" qui améliorent le confort, mais ne sont pas vitaux pour valider le concept.*

| Action / Fonctionnalité | Justification |
| :--- | :--- |
| **Messagerie privée** | Permet d'approfondir les discussions, mais les commentaires publics suffisent au début. |
| **Filtrage des posts** | Améliore la navigation (filtrer par ELO ou type de partie) mais moins urgent que la recherche. |
| **Envoi de fichiers en messagerie** | Une extension de la messagerie pour partager des fichiers de parties en privé. |

## 4. Won't Have (Pour plus tard)
*Fonctionnalités exclues du périmètre actuel pour éviter de surcharger le développement initial.*

| Action / Fonctionnalité | Justification |
| :--- | :--- |
| **Tournois proches de chez nous** | Très complexe à mettre en œuvre (géolocalisation, partenariats avec clubs). |

---

## Justification du périmètre
La priorité absolue a été donnée à la **crédibilité de l'échange technique**. C'est pourquoi le système de fichiers (PGN/Images) et l'affichage de l'ELO sont en "Must Have". La partie sociale directe (messagerie) et les événements IRL (tournois) sont relayés au second plan pour se concentrer sur la qualité des analyses partagées.