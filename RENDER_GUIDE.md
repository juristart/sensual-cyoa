# Déploiement sur Render - Étape par Étape

Pour mettre votre jeu **Sensual CYOA** en ligne de manière permanente et gratuite avec Render, suivez ces étapes :

## 1. Préparer vos fichiers sur GitHub
Render a besoin que votre code soit sur GitHub pour le déployer automatiquement.
1. Créez un compte sur [GitHub](https://github.com) si ce n'est pas déjà fait.
2. Créez un nouveau dépôt (repository) appelé `sensual-cyoa`.
3. Envoyez tous les fichiers du dossier `sensual-cyoa` sur ce dépôt.
   *Si vous ne savez pas comment faire, vous pouvez simplement "Uploader" les fichiers via l'interface web de GitHub (bouton "Add file" > "Upload files").*

## 2. Configurer Render
1. Allez sur [render.com](https://render.com) et connectez-vous avec votre compte GitHub.
2. Cliquez sur le bouton **"New +"** en haut à droite, puis sur **"Web Service"**.
3. Sélectionnez votre dépôt `sensual-cyoa` dans la liste.
4. Remplissez les informations suivantes :
   - **Name :** `sensual-cyoa` (ou ce que vous voulez)
   - **Environment :** `Node`
   - **Build Command :** `npm install`
   - **Start Command :** `npm start`
5. Choisissez le plan **"Free"**.

## 3. Lancer le déploiement
1. Cliquez sur **"Create Web Service"** en bas de la page.
2. Attendez quelques minutes que les barres de log deviennent vertes.
3. Une fois terminé, Render vous donnera une URL en haut de la page (ex: `https://sensual-cyoa.onrender.com`).

---

### Pourquoi utiliser Render plutôt que localtunnel ?
- **Lien permanent** : Le lien ne change jamais.
- **Toujours en ligne** : Votre ordinateur peut être éteint, le jeu reste accessible.
- **Sécurité** : Plus de problème de mot de passe (IP publique).
