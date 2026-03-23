# Déploiement sur Render - Étape par Étape

Pour mettre votre jeu **Sensual CYOA** en ligne de manière permanente et gratuite avec Render, suivez ces étapes :

## 1. Préparer vos fichiers sur GitHub
1. Créez un compte sur [GitHub](https://github.com).
2. Créez un nouveau dépôt appelé `sensual-cyoa`.
3. Envoyez les fichiers `server.js`, `package.json` et le dossier `public/` sur ce dépôt.

## 2. Configurer Render
1. Allez sur [render.com](https://render.com) et connectez-vous avec GitHub.
2. Cliquez sur **"New +"** > **"Web Service"**.
3. Sélectionnez votre dépôt `sensual-cyoa`.
4. Remplissez les informations suivantes :
   - **Environment :** `Node`
   - **Build Command :** `npm install`
   - **Start Command :** `npm start`
5. Choisissez le plan **"Free"**.

## 3. Lancer le déploiement
1. Cliquez sur **"Create Web Service"**.
2. Une fois terminé, Render vous donnera une URL (ex: `https://sensual-cyoa.onrender.com`).

---
**Note :** Le service est désormais 100% Web. Plus besoin de scanner de QR code WhatsApp. Connectez-vous simplement à l'URL fournie pour jouer avec Jitsi intégré.
