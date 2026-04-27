-- Adminer 5.4.1 PostgreSQL 15.15 dump

DROP TABLE IF EXISTS "comment";
DROP SEQUENCE IF EXISTS comment_id_seq;
CREATE SEQUENCE comment_id_seq INCREMENT 1 MINVALUE 1 MAXVALUE 32767 CACHE 1;

CREATE TABLE "public"."comment" (
    "id" smallint DEFAULT nextval('comment_id_seq') NOT NULL,
    "user_id" text NOT NULL,
    "post_id" text NOT NULL,
    "like_nb" integer NOT NULL,
    "timepost" timestamp NOT NULL,
    "comment" text NOT NULL,
    CONSTRAINT "comment_pkey" PRIMARY KEY ("id")
)
WITH (oids = false);

INSERT INTO "comment" ("id", "user_id", "post_id", "like_nb", "timepost", "comment") VALUES
(1,	'QueensGambit',	'1',	12,	'2026-01-28 14:26:16.929092',	'La Sicilienne restera toujours l''arme préférée des joueurs combatifs !'),
(2,	'Garry_The_Goat',	'1',	8,	'2026-01-28 14:26:16.929092',	'Tout dépend du niveau de préparation théorique en face.'),
(3,	'GrandMaster2026',	'2',	45,	'2026-01-28 14:26:16.929092',	'Tellement vrai, je me faisais toujours avoir au début.'),
(4,	'BishopPower',	'2',	5,	'2026-01-28 14:26:16.929092',	'Sauf si c''est pour un mat du berger rapide sur un débutant haha.'),
(5,	'TigerOfMadras',	'3',	102,	'2026-01-28 14:26:16.929092',	'Une légende ! Merci pour ce partage Garry.'),
(6,	'GrandMaster2026',	'4',	3,	'2026-01-28 14:26:16.929092',	'Le fameux cadeau grec !'),
(7,	'QueensGambit',	'5',	15,	'2026-01-28 14:26:16.929092',	'Le futur des échecs est déjà là.'),
(8,	'BishopPower',	'6',	0,	'2026-01-28 14:26:16.929092',	'Le DGT Pegasus est pas mal du tout pour le prix.'),
(9,	'Garry_The_Goat',	'7',	22,	'2026-01-28 14:26:16.929092',	'Le Gambit Dame Refusé est solide comme un roc.'),
(10,	'TigerOfMadras',	'8',	30,	'2026-01-28 14:26:16.929092',	'Cette finale de cavaliers était incroyable.'),
(11,	'GrandMaster2026',	'9',	60,	'2026-01-28 14:26:16.929092',	'On a tous connu ça... la douleur est réelle.'),
(12,	'QueensGambit',	'10',	12,	'2026-01-28 14:26:16.929092',	'50 par jour ? Quel courage, j''en fais à peine 10.'),
(13,	'Garry_The_Goat',	'11',	-5,	'2026-01-28 14:26:16.929092',	'C''est efficace, mais avouons que c''est un peu monotone.'),
(14,	'BishopPower',	'11',	14,	'2026-01-28 14:26:16.929092',	'Pas d''accord, il y a des lignes très agressives !'),
(15,	'TigerOfMadras',	'12',	2,	'2026-01-28 14:26:16.929092',	'Je suis dispo dans 20 minutes, envoie l''invit.'),
(16,	'GrandMaster2026',	'13',	18,	'2026-01-28 14:26:16.929092',	'Un classique indispensable dans toute bibliothèque.'),
(17,	'QueensGambit',	'14',	7,	'2026-01-28 14:26:16.929092',	'C''est technique, il faut bien enfermer le roi dans le coin.'),
(18,	'Garry_The_Goat',	'15',	40,	'2026-01-28 14:26:16.929092',	'La FIDE devrait se concentrer sur l''anti-triche avant tout.'),
(19,	'BishopPower',	'15',	9,	'2026-01-28 14:26:16.929092',	'Entièrement d''accord avec Garry.'),
(20,	'TigerOfMadras',	'1',	3,	'2026-01-28 14:26:16.929092',	'Moi je préfère la Caro-Kann, plus solide.'),
(21,	'GrandMaster2026',	'16',	25,	'2026-01-28 14:26:16.930936',	'Super cours Luc, tes conseils sur la psychologie sont top.'),
(22,	'BulletQueen',	'17',	50,	'2026-01-28 14:26:16.930936',	'L''IA ne tue pas la créativité, elle nous force juste à être plus précis !'),
(23,	'Stockfish_Enjoyer',	'18',	10,	'2026-01-28 14:26:16.930936',	'Je serai là pour te sniper en stream ! Prépares-toi.'),
(24,	'PatrimoineEchecs',	'16',	2,	'2026-01-28 14:26:16.930936',	'À mon époque, on apprenait ça dans les livres, pas en vidéo.'),
(25,	'CoachLuc',	'20',	105,	'2026-01-28 14:26:16.930936',	'C''est la règle du "En Passant" ! Google ça, tu vas voir, c''est magique.'),
(26,	'NoobMaster',	'20',	-20,	'2026-01-28 14:26:16.930936',	'Ah ok... je croyais que mon adversaire trichait. My bad.'),
(27,	'Garry_The_Goat',	'17',	88,	'2026-01-28 14:26:16.930936',	'L''ordinateur est un outil, pas une fin en soi.'),
(28,	'BishopPower',	'19',	14,	'2026-01-28 14:26:16.930936',	'Magnifique pièce ! Le bois a l''air d''être de super qualité.'),
(29,	'QueensGambit',	'18',	30,	'2026-01-28 14:26:16.930936',	'24h de Bullet ? Tu vas finir avec les yeux en compote.'),
(30,	'TigerOfMadras',	'17',	5,	'2026-01-28 14:26:16.930936',	'Moi j''utilise Stockfish pour analyser mes erreurs, c''est tout.'),
(31,	'GrandMaster2026',	'21',	12,	'2026-01-28 14:26:16.932791',	'La DGT 3000 est indispensable pour les tournois pro, elle affiche les secondes dès le début.'),
(32,	'BishopPower',	'22',	45,	'2026-01-28 14:26:16.932791',	'Rien de tel qu''un cavalier qui finit le travail en beauté.'),
(33,	'QueensGambit',	'23',	8,	'2026-01-28 14:26:16.932791',	'Totalement d''accord, je fais du yoga pour rester concentrée 4h.'),
(34,	'Garry_The_Goat',	'25',	150,	'2026-01-28 14:26:16.932791',	'Important de le rappeler, beaucoup de joueurs se trompent encore sur la triple répétition aussi.'),
(35,	'TigerOfMadras',	'26',	3,	'2026-01-28 14:26:16.932791',	'Essaie de jouer d5 et Nf6 rapidement pour contester le centre.'),
(36,	'AnnaChess',	'24',	20,	'2026-01-28 14:26:16.932791',	'Bienvenue au club, j''ai balancé ma souris hier pour la même raison...'),
(37,	'CoachLuc',	'28',	15,	'2026-01-28 14:26:16.932791',	'Respire par le ventre et ne regarde pas le classement de ton adversaire avant la partie.'),
(38,	'Stockfish_Enjoyer',	'29',	1,	'2026-01-28 14:26:16.932791',	'Je t''ai battu 3 fois de suite, tu es trop lent !'),
(39,	'TheArbiter',	'27',	5,	'2026-01-28 14:26:16.932791',	'40 coups contre un 2200 c''est une belle performance pour ton niveau.'),
(40,	'LeGrandPat',	'30',	2,	'2026-01-28 14:26:16.932791',	'Félicitations aux nouveaux titrés, le niveau mondial explose.'),
(41,	'NoobMaster',	'25',	-5,	'2026-01-28 14:26:16.932791',	'Et si on bouge le roi et qu''on revient, ça remet le compteur à zéro ?'),
(42,	'ChessPro99',	'28',	4,	'2026-01-28 14:26:16.932791',	'Écouter de la musique calme juste avant la ronde m''aide beaucoup.'),
(43,	'BlitzKing',	'21',	0,	'2026-01-28 14:26:16.932791',	'Trop chère pour ce que c''est, une appli sur téléphone suffit pour s''entraîner.'),
(44,	'AnnaChess',	'22',	10,	'2026-01-28 14:26:16.932791',	'Surtout quand c''est un sacrifice de dame qui le prépare !'),
(45,	'BishopPower',	'26',	7,	'2026-01-28 14:26:16.932791',	'Le Setup avec g6 et Bg7 (Est-Indienne) marche pas mal contre le Londres.');

DROP TABLE IF EXISTS "post";
DROP SEQUENCE IF EXISTS post_id_seq;
CREATE SEQUENCE post_id_seq INCREMENT 1 MINVALUE 1 MAXVALUE 32767 CACHE 1;

CREATE TABLE "public"."post" (
    "id" smallint DEFAULT nextval('post_id_seq') NOT NULL,
    "user" text NOT NULL,
    "tag" text NOT NULL,
    "post" text NOT NULL,
    "timepost" timestamp NOT NULL,
    "like" integer NOT NULL,
    "share" integer NOT NULL,
    "title" text NOT NULL,
    CONSTRAINT "post_pkey" PRIMARY KEY ("id")
)
WITH (oids = false);


INSERT INTO "post" ("id", "user", "tag", "post", "timepost", "like", "share", "title") VALUES
(1,	'GrandMaster2026',	'Ouverture',	'Que pensez-vous de la défense Sicilienne en 2026 ? Toujours viable ?',	'2026-01-28 14:26:16.928285', 1, 1, 'Bonjour'),
(2,	'QueensGambit',	'Débutant',	'Astuce : Ne sortez pas votre Reine trop tôt dans la partie !',	'2026-01-28 14:26:16.928285', 1, 1, 'Bonjour'),
(3,	'Garry_The_Goat',	'Histoire',	'Souvenir de mon match contre Deep Blue. L’IA a bien changé depuis.',	'2026-01-28 14:26:16.928285', 1, 1, 'Bonjour'),
(4,	'BishopPower',	'Tactique',	'Le sacrifice de fou en h7 : un classique indémodable.',	'2026-01-28 14:26:16.928285', 1, 1, 'Bonjour'),
(5,	'TigerOfMadras',	'Tournoi',	'Félicitations à Gukesh pour sa performance au dernier tournoi des Candidats !',	'2026-01-28 14:26:16.928285', 1, 1, 'Bonjour'),
(6,	'GrandMaster2026',	'Matériel',	'Quel est le meilleur échiquier électronique pour s''entraîner seul ?',	'2026-01-28 14:26:16.928285', 1, 1, 'Bonjour'),
(7,	'QueensGambit',	'Stratégie',	'Le Gambit de la Dame : Pourquoi je préfère la variante refusée.',	'2026-01-28 14:26:16.928285', 1, 1, 'Bonjour'),
(8,	'Garry_The_Goat',	'Analyse',	'Analyse de la partie Carlsen vs Firouzja d''hier. Une masterclass de finales.',	'2026-01-28 14:26:16.928285', 1, 1, 'Bonjour'),
(9,	'BishopPower',	'Humour',	'Ma tête quand je réalise que j''ai pré-shooté un coup et que j''ai perdu ma tour...',	'2026-01-28 14:26:16.928285', 1, 1, 'Bonjour'),
(10,	'TigerOfMadras',	'Entraînement',	'Combien de problèmes de tactique faites-vous par jour ? Perso, 50.',	'2026-01-28 14:26:16.928285', 1, 1, 'Bonjour'),
(11,	'GrandMaster2026',	'Ouverture',	'Le système de Londres est-il vraiment ennuyeux ou juste efficace ?',	'2026-01-28 14:26:16.928285', 1, 1, 'Bonjour'),
(12,	'QueensGambit',	'Blitz',	'Je cherche des partenaires pour du 3+2 ce soir, qui est chaud ?',	'2026-01-28 14:26:16.928285', 1, 1, 'Bonjour'),
(13,	'Garry_The_Goat',	'Livres',	'Relire "Mon Système" d''Aron Nimzowitsch change une vie de joueur.',	'2026-01-28 14:26:16.928285', 1, 1, 'Bonjour'),
(14,	'BishopPower',	'Finales',	'Comment gagner avec un Roi et deux Fous contre un Roi seul ?',	'2026-01-28 14:26:16.928285', 1, 1, 'Bonjour'),
(15,	'TigerOfMadras',	'Actualité',	'Les nouveaux règlements de la FIDE font polémique, votre avis ?',	'2026-01-28 14:26:16.928285', 1, 1, 'Bonjour'),
(16,	'CoachLuc',	'Coaching',	'Nouveau cours gratuit : comment punir l''anticipation excessive de l''adversaire !',	'2026-01-28 14:26:16.930388', 1, 1, 'Bonjour'),
(17,	'Stockfish_Enjoyer',	'IA',	'Est-ce que vous pensez que l''IA a tué la créativité humaine aux échecs ?',	'2026-01-28 14:26:16.930388', 1, 1, 'Bonjour'),
(18,	'BulletQueen',	'Streaming',	'Je lance un marathon de 24h en Bullet sur ma chaîne à 20h ! Qui vient ?',	'2026-01-28 14:26:16.930388', 1, 1, 'Bonjour'),
(19,	'PatrimoineEchecs',	'Collection',	'Regardez cet échiquier en bois de santal que j''ai déniché en brocante.',	'2026-01-28 14:26:16.930388', 1, 1, 'Bonjour'),
(20,	'NoobMaster',	'Aide',	'Pourquoi je ne peux pas prendre le pion alors qu''il vient de bouger de deux cases ? (C''est pas un bug ?)',	'2026-01-28 14:26:16.930388', 1, 1, 'Bonjour'),
(21,	'ChessPro99',	'Matériel',	'Quelqu''un a testé la pendule DGT 3000 ? Elle vaut le coup par rapport à la 2010 ?',	'2026-01-28 14:26:16.932185', 1, 1, 'Bonjour'),
(22,	'LeGrandPat',	'Tactique',	'Le mat étouffé est quand même la plus belle sensation du jeu, vous ne trouvez pas ?',	'2026-01-28 14:26:16.932185', 1, 1, 'Bonjour'),
(23,	'AnnaChess',	'Vlog',	'Je partage ma préparation physique avant le championnat de France. Le cardio compte aussi !',	'2026-01-28 14:26:16.932185', 1, 1, 'Bonjour'),
(24,	'BlitzKing',	'Humeur',	'Perdre au temps avec une dame d''avance en 1+0... Je vais tout casser !',	'2026-01-28 14:26:16.932185', 1, 1, 'Bonjour'),
(25,	'TheArbiter',	'Règles',	'Petit rappel : la règle des 50 coups s''applique s''il n''y a ni prise, ni mouvement de pion.',	'2026-01-28 14:26:16.932185', 1, 1, 'Bonjour'),
(26,	'ChessPro99',	'Ouverture',	'Besoin de conseils pour contrer le système de Londres proprement avec les Noirs.',	'2026-01-28 14:26:16.932185', 1, 1, 'Bonjour'),
(27,	'LeGrandPat',	'Analyse',	'Analyse de ma partie contre un 2200 Elo hier soir. J''ai tenu 40 coups !',	'2026-01-28 14:26:16.932185', 1, 1, 'Bonjour'),
(28,	'AnnaChess',	'Question',	'Des conseils pour mieux gérer le stress pendant la première heure d''une partie longue ?',	'2026-01-28 14:26:16.932185', 1, 1, 'Bonjour'),
(29,	'BlitzKing',	'Défi',	'Je joue en Bullet (1+0) toute la soirée, venez me défier ! Pseudo : BlitzKing_TV',	'2026-01-28 14:26:16.932185', 1, 1, 'Bonjour'),
(30,	'TheArbiter',	'News',	'La liste des nouveaux titres de Grands Maîtres vient d''être validée par la FIDE.',	'2026-01-28 14:26:16.932185', 1, 1, 'Bonjour');

DROP TABLE IF EXISTS "user";
DROP SEQUENCE IF EXISTS user_id_seq;
CREATE SEQUENCE user_id_seq INCREMENT 1 MINVALUE 1 MAXVALUE 2147483647 CACHE 1;

CREATE TABLE "public"."user" (
    "id" integer DEFAULT nextval('user_id_seq') NOT NULL,
    "user" text NOT NULL,
    "pseudo" text NOT NULL,
    "mdp" text NOT NULL,
    "time" timestamp NOT NULL,
    "lastlog" timestamp NOT NULL,
    CONSTRAINT "user_pkey" PRIMARY KEY ("id")
)
WITH (oids = false);

INSERT INTO "user" ("id", "user", "pseudo", "mdp", "time", "lastlog") VALUES
(1,	'magnus_fan@chess.com',	'GrandMaster2026',	'pion_e4_gagnant',	'2026-01-28 14:26:16.927386',	'2026-01-28 14:26:16.927386'),
(2,	'beth_harmon@gmail.com',	'QueensGambit',	'checkmate123',	'2026-01-28 14:26:16.927386',	'2026-01-28 14:26:16.927386'),
(3,	'kaspa_chess@orange.fr',	'Garry_The_Goat',	'deepblue_was_lucky',	'2026-01-28 14:26:16.927386',	'2026-01-28 14:26:16.927386'),
(4,	'stratège_fou@outlook.fr',	'BishopPower',	'diagonal_line',	'2026-01-28 14:26:16.927386',	'2026-01-28 14:26:16.927386'),
(5,	'anand_fan@chess.in',	'TigerOfMadras',	'vishnu_chess',	'2026-01-28 14:26:16.927386',	'2026-01-28 14:26:16.927386'),
(6,	'coach_luc@chess-academy.fr',	'CoachLuc',	'pedagogie2026',	'2026-01-28 14:26:16.929818',	'2026-01-28 14:26:16.929818'),
(7,	'bot_tester@stockfish.org',	'Stockfish_Enjoyer',	'engine_go_brrr',	'2026-01-28 14:26:16.929818',	'2026-01-28 14:26:16.929818'),
(8,	'vieux_sage@wanadoo.fr',	'PatrimoineEchecs',	'ivoire1950',	'2026-01-28 14:26:16.929818',	'2026-01-28 14:26:16.929818'),
(9,	'anonyme_du_62@gmail.com',	'NoobMaster',	'123456',	'2026-01-28 14:26:16.929818',	'2026-01-28 14:26:16.929818'),
(10,	'clara_blitz@icloud.com',	'BulletQueen',	'speed_of_light',	'2026-01-28 14:26:16.929818',	'2026-01-28 14:26:16.929818'),
(11,	'chesspro_99@yahoo.fr',	'ChessPro99',	'elo_is_just_a_number',	'2026-01-28 14:26:16.93158',	'2026-01-28 14:26:16.93158'),
(12,	'grand_pat@free.fr',	'LeGrandPat',	'pat_for_the_win',	'2026-01-28 14:26:16.93158',	'2026-01-28 14:26:16.93158'),
(13,	'anna_chess@gmail.com',	'AnnaChess',	'check_the_king',	'2026-01-28 14:26:16.93158',	'2026-01-28 14:26:16.93158'),
(14,	'blitz_king@gmail.com',	'BlitzKing',	'fast_fingers',	'2026-01-28 14:26:16.93158',	'2026-01-28 14:26:16.93158'),
(15,	'the_arbiter@fide.com',	'TheArbiter',	'respect_the_rules',	'2026-01-28 14:26:16.93158',	'2026-01-28 14:26:16.93158');

-- 2026-01-28 14:35:46 UTC
