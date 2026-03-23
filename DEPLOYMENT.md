# Guide de Déploiement - Sensual CYOA

Ce projet est une application Web interactive avec chat et vidéo (Jitsi) intégrés. Voici comment le mettre en ligne.

## 1. Solution Rapide : Render (Gratuit & Recommandé)
Render est la solution la plus simple pour héberger l'application de façon permanente.

1. **GitHub** : Créez un dépôt et poussez-y les fichiers (`server.js`, `package.json`, `public/`).
2. **Render** : Créez un "Web Service", liez votre compte GitHub et sélectionnez le dépôt.
3. **Configuration** :
   - Build Command : `npm install`
   - Start Command : `npm start`
4. **URL** : Render vous donnera un lien type `https://sensual-cyoa.onrender.com`.

## 2. Solution Locale (Test) : Tunnel Localtunnel
Si vous voulez tester rapidement sans déploiement :
1. Lancez le serveur : `node server.js`
2. Ouvrez un tunnel : `npx localtunnel --port 3000`
3. Utilisez le lien généré pour partager l'accès.

---
**Note :** L'intégration vidéo utilise Jitsi Meet. Tout le flux passe par leurs serveurs sécurisés, garantissant une fluidité optimale sans charge supplémentaire pour votre serveur Render.
