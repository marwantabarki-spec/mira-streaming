# MIRA — site vitrine et app macOS

Prototype MIRA réunissant le catalogue web de démonstration, l’application native macOS, son code source et ses téléchargements. Site statique en HTML/CSS/JavaScript, prêt à publier depuis la racine du dépôt GitHub.

## Contenu

- `index.html` : catalogue et navigation du prototype web.
- `admin.html` : Studio MIRA pour gérer les fiches et importer les médias.
- `supabase-admin.sql` : tables, bucket et règles d’accès du Studio.
- `docs/ADMINISTRATION.md` : guide de configuration et d’utilisation.
- `downloads.html` : téléchargement de l’app Mac, du code source et consignes de confirmation e-mail.
- `MIRA-Mac.zip` : app macOS universelle (Intel et Apple Silicon), macOS 14+.
- `MIRA-Mac-source.zip` et `macOS/` : projet Xcode/SwiftUI.
- Le bouton « Code source complet » télécharge l’archive GitHub du site, du Studio et de l’app.

## Comptes

L’inscription, la connexion, la confirmation e-mail et la gestion du téléphone sont intégrées à l’app macOS et utilisent Supabase. Le site public ne collecte pas de mot de passe ; la page privée `admin.html` se connecte à Supabase Auth et n’autorise que les comptes inscrits dans `mira_admins`. Le guide d’administration explique la mise en place. Le projet Supabase fourni active l’authentification e-mail, mais le fournisseur téléphone est désactivé. Ajoute `mira://auth/callback` aux URL de redirection autorisées dans Supabase et configure un SMTP pour les e-mails.

La clé `sb_publishable_…` incluse dans l’app est une clé publique prévue pour les applications clientes. Aucun secret serveur (`sb_secret` / `service_role`) ne doit être publié.

## Publication

Dans GitHub, ouvre **Settings > Pages**, sélectionne **Deploy from a branch**, `main`, `/ (root)`, puis enregistre. La page `downloads.html` héberge les téléchargements ; le code reste aussi disponible dans le dépôt et l’archive source.

Le catalogue reste une démo. « Creed II » ouvre uniquement sa bande-annonce officielle publiée par MGM sur YouTube ; le film complet n’est pas inclus. « Sintel » est un film de test lisible dans le lecteur et distribué sous licence Creative Commons Attribution 3.0. Crédit : © Blender Foundation / Durian Open Movie Project, [source](https://durian.blender.org/) et [licence CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Le flux de test est lu depuis Wikimedia Commons ; il n’est pas hébergé dans ce dépôt. N’importe quel média ajouté depuis le Studio doit être diffusé avec l’autorisation des ayants droit. Les fichiers vidéo importés sont accessibles par leur URL publique. Sur Supabase Free, la limite actuelle est de 50 Mo par fichier ; un film complet HD nécessite un forfait et un service adaptés.
