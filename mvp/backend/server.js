const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middlewares
app.use(express.json());
app.use(cors());

// Configuration du pool PostgreSQL
const db = new Pool({
    host: process.env.HOST_DB || 'localhost',
    user: process.env.USER_DB || 'postgres',
    password: process.env.MDP_DB || 'postgres',
    database: process.env.NAME_DB || 'mydb',
    port: process.env.PORT_DB || 5432,
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
});

// Test de connexion
db.connect((err, client, release) => {
    if (err) {
        console.error('Erreur de connexion à la DB PostGreSQL :', err.message);
    } else {
        console.log('Connecté à la base de données PostgreSQL via Pool !');
        release();
    }
});

// Gestion des erreurs du pool
db.on('error', (err) => {
    console.error('Erreur inattendue sur le client PostgreSQL :', err);
});

//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~//
// ROUTES POSTS
//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~//

//~~~~~~Créer un post~~~~~~//
app.post('/posts/create', async (req, res) => {
    try {   
        const { user, message, tag, title } = req.body;
        if (!user || !message) {
            return res.status(400).json({ 
                error: "username et message requis" 
            });
        }
        const tags = tag ? (typeof tag === 'string' ? tag : JSON.stringify(tag)) : '';
        
        const sql = `INSERT INTO post ("user", tag, post, timepost, title, "like", share) VALUES ($1, $2, $3, NOW(), $4, 0, 0) RETURNING id`;
        const result = await db.query(sql, [user, tags, message, title]);
        
        res.status(201).json({ 
            id: result.rows[0].id, 
            user, 
            message,
            tag: tags,
            title,
            like: 0,
            share: 0,
            status: "Succès création post" 
        });
    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ error: error.message });
    }
});
// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~//

//~~~~~Récupérer tous les posts~~~~~~//
app.get('/posts', async (req, res) => {
    try {
        const sql = `SELECT id, "user", post as message, tag, "like", "share", title, timepost as created_at FROM post ORDER BY timepost DESC`;
        const result = await db.query(sql);
        
        res.json(result.rows);
    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ error: error.message });
    }
});
// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~//

//~~~~~~Rechercher des posts~~~~~~//
app.get('/posts/search', async (req, res) => {
    try {
        const { q } = req.query;
        
        const sql = `SELECT id, "user", post as message, tag, "like", "share", title, timepost as created_at FROM post WHERE post ILIKE $1 ORDER BY timepost DESC`;
        const result = await db.query(sql, [`%${q}%`]);
        
        res.json(result.rows);
    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ error: error.message });
    }
});
// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~//

//~~~~~~Récupérer un post ID~~~~~~//
app.get('/posts/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        const sql = `SELECT id, "user", post as message, tag, "like", "share", title, timepost as created_at FROM post WHERE id = $1`;
        const result = await db.query(sql, [id]);
        
        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Post pas trouvé" });
        }
        
        res.json(result.rows[0]);
    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ error: error.message });
    }
});
// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~//



//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~//
// ROUTES UTILISATEURS
//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~//

//~~~~~~Inscription~~~~~~//
app.post('/users/register', async (req, res) => {
    try {
        const { user, pseudo, password } = req.body;
        if (!user || !password || !pseudo) {
            return res.status(400).json({ 
                error: "user, pseudo et password requis" 
            });
        }
        
        const sql = `INSERT INTO "user" ("user", pseudo, mdp, time, lastlog) VALUES ($1, $2, $3, NOW(), NOW()) RETURNING id`;
        const result = await db.query(sql, [user, pseudo, password]);
        
        res.status(201).json({ 
            id: result.rows[0].id,
            user,
            pseudo,
            message: "Succès création utilisateur" 
        });
    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ error: error.message });
    }
});
// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~//

//~~~~~~Connexion~~~~~//
app.post('/users/login', async (req, res) => {
    try {
        const { user, password } = req.body;
        
        if (!user || !password) {
            return res.status(400).json({ 
                error: "user et password requis" 
            });
        }
        
        const result = await db.query(
            'SELECT * FROM "user" WHERE "user" = $1 AND mdp = $2', 
            [user, password]
        );
        
        if (result.rows.length === 0) {
            return res.status(401).json({ error: "user ou mot de passe incorrect" });
        }
        
        await db.query(
            'UPDATE "user" SET lastlog = NOW() WHERE id = $1',
            [result.rows[0].id]
        );
        
        res.json({ 
            message: "Connexion réussie",
            user: {
                id: result.rows[0].id,
                user: result.rows[0].user,
                pseudo: result.rows[0].pseudo
            }
        });
    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ error: error.message });
    }
});
// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~//

//~~~~~~Récupérer tous les utilisateurs~~~~~~//
app.get('/users', async (req, res) => {
    try {
        const sql = `SELECT id, "user", pseudo, time as created_at, lastlog FROM "user"`;
        const result = await db.query(sql);
        res.json(result.rows);
    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ error: error.message });
    }
});
// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~//

//~~~~~~Récupérer un utilisateur~~~~~~//
app.get('/users/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await db.query(
            'SELECT id, "user", pseudo, time as created_at, lastlog FROM "user" WHERE id = $1', 
            [id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Utilisateur non trouvé" });
        }
        res.json(result.rows[0]);
    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ error: error.message });
    }
});
// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~//

//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~//
// ROUTES COMMENTAIRES
//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~//

//~~~~~~Route pour ajouter un commentaire~~~~~~//
app.post('/posts/:postId/comments', async (req, res) => {
    try {
        const { postId } = req.params;
        const { user_id, content } = req.body;
        
        if (!user_id || !content) {
            return res.status(400).json({ 
                error: "user_id et content sont requis" 
            });
        }
        
        // Vérifier que le post existe
        const posts = await db.query('SELECT * FROM post WHERE id = $1', [postId]);
        
        if (posts.rows.length === 0) {
            return res.status(404).json({ error: "Post non trouvé" });
        }
        
        const sql = `INSERT INTO comment (user_id, post_id, comment, like_nb, timepost) VALUES ($1, $2, $3, 0, NOW()) RETURNING id`;
        const result = await db.query(sql, [user_id, postId, content]);
        
        res.status(201).json({ 
            id: result.rows[0].id,
            user_id,
            post_id: postId,
            content,
            message: "Succès création commentaire"
        });
    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ error: error.message });
    }
});
// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~//

//~~~~~~Route pour récupérer les commentaires d'un post~~~~~~//
app.get('/posts/:postId/comments', async (req, res) => {
    try {
        const { postId } = req.params;
        const sql = `SELECT id, user_id, post_id, comment as content, like_nb, timepost as created_at FROM comment WHERE post_id = $1 ORDER BY timepost DESC`;
        const result = await db.query(sql, [postId]);
        
        res.json(result.rows);
    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ error: error.message });
    }
});
// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~//

//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~//
// ROUTES STATISTIQUES
//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~//

//~~~~~~Récupérer les statistiques des posts~~~~~~//
app.get('/stats/posts', async (req, res) => {
    try {
        const total = await db.query('SELECT COUNT(*) as count FROM post');
        
        const today = await db.query(
            'SELECT COUNT(*) as count FROM post WHERE DATE(timepost) = CURRENT_DATE'
        );
        const thisWeek = await db.query(
            'SELECT COUNT(*) as count FROM post WHERE DATE_TRUNC(\'week\', timepost) = DATE_TRUNC(\'week\', CURRENT_DATE)'
        );
        
        const thisMonth = await db.query(
            'SELECT COUNT(*) as count FROM post WHERE DATE_TRUNC(\'month\', timepost) = DATE_TRUNC(\'month\', CURRENT_DATE)'
        ); 
        res.json({
            total: parseInt(total.rows[0].count),
            today: parseInt(today.rows[0].count),
            thisWeek: parseInt(thisWeek.rows[0].count),
            thisMonth: parseInt(thisMonth.rows[0].count)
        });
    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ error: error.message });
    }
});


//~~~~~~Ajouter 1 like post~~~~~~//
app.put('/:idCom/Addlike', async (req, res) => {
    try {
        const { idCom } = req.params;
        
        const sql = `
        UPDATE post 
        SET "like" = "like" + 1 
        WHERE id = $1 
        RETURNING "like"
    `;
        
        const result = await db.query(sql, [idCom]);

        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Commentaire non trouvé" });
        }
        const nouveauLikeCount = result.rows[0].like;
        res.status(200).json({ 
            like_nb: nouveauLikeCount,
            message: "Like ajouté avec succès"
        });

    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ error: error.message });
    }
});
// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~//

//~~~~~~Ajouter 1 like com~~~~~~//
app.put('Comment/:idCom/Addlike', async (req, res) => {
    try {
        const { idCom } = req.params;
        
        const sql = `
        UPDATE comment 
        SET "like_nb" = "like_nb" + 1 
        WHERE id = $1 
        RETURNING "like_nb"
    `;
        
        const result = await db.query(sql, [idCom]);

        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Commentaire non trouvé" });
        }
        const nouveauLikeCount = result.rows[0].like_nb;
        res.status(200).json({ 
            like_nb: nouveauLikeCount,
            message: "Like ajouté avec succès"
        });

    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ error: error.message });
    }
});
// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~//


// Démarrage du serveur
app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});