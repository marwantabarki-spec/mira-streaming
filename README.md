# MIRA — site vitrine et app macOS

Prototype MIRA réunissant le catalogue web de démonstration, l’application native macOS, son code source et ses téléchargements. Site statique en HTML/CSS/JavaScript, prêt à publier depuis la racine du dépôt GitHub.

## Contenu

- `index.html` : catalogue et navigation du prototype web.
- `downloads.html` : téléchargement de l’app Mac, du code source et consignes de confirmation e-mail.
- `MIRA-Mac.zip` : app macOS universelle (Intel et Apple Silicon), macOS 14+.
- `MIRA-Mac-source.zip` et `macOS/` : projet Xcode/SwiftUI.

## Comptes

L’inscription, la connexion, la confirmation e-mail et la gestion du téléphone sont intégrées à l’app macOS et utilisent Supabase. Le site GitHub Pages reste une vitrine et un espace de téléchargement ; il ne collecte pas de mots de passe. Le projet Supabase fourni active l’authentification e-mail, mais le fournisseur téléphone est désactivé. Ajoute `mira://auth/callback` dans les URL de redirection Supabase. Configure un SMTP pour les e-mails et active Auth > Providers > Phone avec un fournisseur SMS pour envoyer les codes téléphone.

La clé `sb_publishable_…` incluse dans l’app est une clé publique prévue pour les applications clientes. Aucun secret serveur (`sb_secret` / `service_role`) ne doit être publié.

## Publication

Dans GitHub, ouvre **Settings > Pages**, sélectionne **Deploy from a branch**, `main`, `/ (root)`, puis enregistre. La page `downloads.html` héberge les téléchargements ; le code reste aussi disponible dans le dépôt et l’archive source.

Ce catalogue et les contenus vidéo sont une démo : aucun flux de diffusion ni catalogue sous licence n’est connecté.
