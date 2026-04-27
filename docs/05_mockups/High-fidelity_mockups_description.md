# Justification du Design et Accessibilité - Chess Forum

## 1. Justification des choix de design (UI/UX)

Pour ce projet, nous avons privilégié une approche **"Dark Mode"** (thème sombre), particulièrement adaptée à la communauté des joueurs pour réduire la fatigue oculaire lors de sessions prolongées.

* **Identité visuelle et Palette chromatique :** Nous avons opté pour une base de gris anthracite et de noir pour la sobriété, avec le violet comme couleur d'accentuation. Le violet permet de guider l'œil vers les éléments d'interaction (boutons, tags) sans agresser l'utilisateur.
    
* **Hiérarchie visuelle :** L'information est **centrée** pour minimiser les mouvements oculaires. Les éléments importants (titre du post, ELO du joueur) sont mis en avant par une typographie contrastée.

* **Structure en cartes (Card Design) :** L'utilisation de conteneurs arrondis pour les posts et le profil permet de bien séparer les informations et rend l'interface plus modulaire et aérée.

* **Navigation intuitive :** Les filtres sont placés latéralement pour ne pas encombrer le flux principal de lecture, tout en restant accessibles rapidement.

---

## 2. Décisions concernant l'accessibilité (A11y)

L'accessibilité a été placée au cœur de notre réflexion pour garantir une expérience fluide à tous les types d'utilisateurs, du novice à l'expert.

* **Contrastes et Lisibilité :** Nous avons veillé à ce que le contraste entre le texte blanc/gris clair et le fond sombre respecte les normes de lisibilité, facilitant la lecture pour les personnes malvoyantes.

* **Affordance (Icônes et Textes) :** Chaque action importante est accompagnée d'un **pictogramme explicite** couplé à un libellé textuel. Cela permet une compréhension immédiate de la fonction (ex: la cloche pour les notifications, le pion pour le score ELO).

* **Simplicité de navigation :** La règle du **"un clic pour une action"** a été appliquée. L'architecture est plate pour éviter que l'utilisateur ne se perde dans des sous-menus complexes.

* **Zones de clic généreuses :** Les boutons et éléments interactifs (comme les filtres ou le bouton "Posts") possèdent des surfaces de clic larges, facilitant la navigation pour les personnes ayant une dextérité réduite ou utilisant des écrans tactiles.