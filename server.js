const express = require('express');
const axios = require('axios');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Navigateur Web</title>
            <style>
                body { font-family: Arial, sans-serif; text-align: center; margin-top: 50px; background: #f4f4f9; }
                input[type="text"] { width: 60%; padding: 10px; font-size: 16px; border: 1px solid #ccc; border-radius: 4px; }
                input[type="submit"] { padding: 10px 20px; font-size: 16px; background: #007BFF; color: white; border: none; border-radius: 4px; cursor: pointer; }
            </style>
        </head>
        <body>
            <h2>Moteur de Recherche Débloqué</h2>
            <form action="/recherche" method="POST">
                <input type="text" name="url" placeholder="Entrez une adresse URL..." required>
                <input type="submit" value="Naviguer">
            </form>
        </body>
        </html>
    `);
});

app.post('/recherche', async (req, res) => {
    let siteCible = req.body.url;
    if (!siteCible.startsWith('http://') && !siteCible.startsWith('https://')) {
        siteCible = 'https://' + siteCible;
    }
    try {
        const reponse = await axios.get(siteCible);
        res.send(reponse.data);
    } catch (error) {
        res.send("<h3>Erreur : Impossible de charger ce site via le proxy.</h3>");
    }
});

app.listen(PORT, () => console.log(`Proxy actif sur le port ${PORT}`));
