## Nous allons suivre le parcours de **Marc**, un joueur intermédiaire (1400 ELO) qui souhaite obtenir une analyse de sa dernière partie et rencontrer des partenaires.

---

# User Journey : Partage d'analyse et Networking

**Persona :** Marc, passionné d'échecs, cherche à progresser et à briser son isolement social.

| Phase | Action (Interface) | Besoin / Attente | Feeling (Honnête) | Points de friction (Problèmes) | Opportunités (Améliorations) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Découverte** | Filtre les posts, clique sur "Catégories", check les notifications et les tournois. | Trouver du contenu pertinent et voir s'il y a des événements IRL proches. | **Curieux mais sélectif.** "J'espère ne pas perdre mon temps avec du spam." | Trop de notifications inutiles ou filtres qui ne renvoient aucun résultat. | Créer un flux personnalisé basé sur le niveau ELO de Marc. |
| **2. Intention** | Clique sur "Créer un post" (Accueil). | Accéder à un espace de rédaction pour sa partie perdue. | **Motivé.** "C'est le moment de comprendre pourquoi j'ai gaffé." | Le bouton est noyé dans l'interface ou demande d'être connecté. | Ajouter un bouton "Analyse rapide" qui ouvre directement la pop-up. |
| **3. Création** | Remplit titre/desc, joint un fichier PGN/Image et publie (Pop-up). | Que ses données techniques (coups d'échecs) soient bien transmises. | **Appliqué mais tendu.** "Si la pop-up se ferme, je perds tout mon texte." | Pas de prévisualisation de l'échiquier. Erreur de format de fichier PGN. | Intégrer un mini-échiquier interactif directement dans la pop-up de création. |
| **4. Interaction** | Lit le contenu, Like/Dislike, commente un post. | Valider les conseils des autres et participer au débat. | **Analytique.** "Ce conseil est bon, mais cet autre me semble faux." | Le système de commentaire est rigide (pas de schémas ou de variantes). | Permettre de répondre avec une variante d'échecs jouable en commentaire. |
| **5. Networking** | Consulte le profil de l'OC (Auteur), vérifie son ELO et son ID Chess.com. | Vérifier si la personne qui le conseille est plus forte que lui. | **Méfiant.** "Il est 1000 ELO et me donne des leçons ? Crédibilité zéro." | Profils incomplets ou ID Chess.com non cliquable. | Badge de "Mentor certifié" pour les joueurs à haut ELO. |
| **6. Connexion** | Ouvre la messagerie, rédige un titre/message, joint un fichier. | Engager une discussion privée pour organiser une revanche. | **Excité / Direct.** "Je vais voir s'il est dispo pour un match." | On ne sait pas si l'utilisateur est en ligne. Pas d'historique clair. | Ajouter un statut "En ligne" et un bouton "Défier en direct". |
| **7. Gestion** | Vérifie ses infos (Profil), se déconnecte ou supprime son compte. | Mettre à jour ses stats ou quitter proprement la plateforme. | **Froid / Définitif.** "C'est bon pour aujourd'hui, je ferme tout." | La synchronisation ELO est lente. Le bouton déconnexion est caché. | Widget de synchro en un clic avec l'API Lichess/Chess.com. |

---

## Focus sur les points clés du parcours

### Le "Moment Eurêka" (Aha! Moment)

Le moment où Marc reçoit un conseil précis via un commentaire sur son post d'analyse. C'est ici que la **valeur de centralisation** de votre application prend tout son sens : il n'a pas eu à chercher un coach pendant des heures, la communauté est venue à lui.

### Les interactions critiques

* **Le filtrage par catégories :** Essentiel pour que l'utilisateur ne soit pas noyé sous la masse d'informations (distinguer l'actualité pro du mentorat amateur).
* **L'ID [Chess.com](https://www.chess.com/fr)/[Lichess](https://lichess.org/fr) :** Un élément crucial de votre Page Profil qui permet de lier l'identité sociale à l'identité de joueur réel.


### Infos

* **Basé sur nos recherches de joueurs de bon et faible niveau, ainsi que l'analyse des forums d'échecs existants, nous avons identifié les besoins principaux et observé les techniques employées.**