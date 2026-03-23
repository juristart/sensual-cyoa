# Guide d'Hébergement - Sensual CYOA

Pour rendre votre jeu accessible sur Internet via un lien, voici les meilleures options :

## 1. Solution Immédiate : Le "Tunnel" (Gratuit)
Si vous voulez jouer **tout de suite** sans configurer de serveur distant, utilisez un outil de tunnel.
1. Lancez votre serveur local : `node server.js`
2. Dans un autre terminal, installez et lancez `localtunnel` :
   ```bash
   npx localtunnel --port 3000
   ```
3. Cela vous donnera un lien type `https://xxxx.loca.lt` que vous pouvez envoyer aux joueurs.

## 2. Hébergement Permanent : Render (Recommandé)
Render est gratuit pour les petites applications Node.js et très simple à utiliser.
1. Créez un compte sur [render.com](https://render.com).
2. Créez un "Web Service".
3. Liez votre dépôt GitHub (ou uploadez les fichiers).
4. Commande de démarrage : `node server.js`
5. Render vous fournira une URL permanente : `https://votre-jeu.onrender.com`.

## 3. Stockage des Fichiers
Tous les fichiers (images, scripts, story) sont déjà organisés dans le dossier `public/`. Il vous suffit d'envoyer tout le dossier `sensual-cyoa` sur votre plateforme de stockage ou de versioning (comme GitHub).

---
**Note sur la Caméra :** L'intégration utilise Jitsi Meet. Aucun stockage de vidéo n'est effectué sur votre serveur, tout passe par les serveurs sécurisés de Jitsi de manière éphémère.
