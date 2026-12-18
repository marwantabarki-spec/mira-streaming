# Guide de MIRA Studio

Le Studio est la page d’administration privée de MIRA. Il permet de créer des fiches de films et de séries, de charger une affiche, une image de fond, une bande-annonce, des vidéos VO/VF et des sous-titres WebVTT. Les fiches publiées apparaissent dans le catalogue du site.

## Première configuration Supabase

1. Connecte-toi au moins une fois dans l’app MIRA avec l’adresse e-mail que tu utiliseras pour l’administration et confirme cette adresse.
2. Ouvre ton projet Supabase, puis **SQL Editor**.
3. Exécute tout le fichier [`supabase-admin.sql`](../supabase-admin.sql). Il crée les tables `mira_titles` et `mira_admins`, le bucket public `mira-media` et des règles RLS qui réservent les imports/modifications aux administrateurs.
4. Dans ce même fichier, copie le dernier bloc `insert into public.mira_admins`, remplace `TON-EMAIL@EXEMPLE.COM` par l’adresse confirmée de ton compte, puis exécute ce bloc séparément. N’ajoute que les comptes qui doivent vraiment gérer le catalogue.
5. Ouvre `admin.html`, connecte-toi avec ce compte MIRA, puis crée une fiche.

Le site utilise seulement l’URL Supabase et la clé `publishable` destinée aux clients publics. N’ajoute jamais de clé `service_role` ou `sb_secret` dans le site.

## Ajouter ou modifier un titre

- Renseigne le nom, le type, le genre, l’année, la durée et le résumé.
- Choisis une affiche et une image de fond pour les pages du catalogue.
- Importe une bande-annonce ou indique l’URL d’une bande-annonce YouTube officielle.
- Importe la version originale (VO) et la version française (VF). Tu peux ajouter d’autres versions audio avec leurs propres fichiers vidéo.
- Ajoute éventuellement un fichier de sous-titres `.vtt`.
- Coche la confirmation des droits, puis enregistre. Tu peux conserver la fiche en brouillon ou la publier.

Les imports vidéo utilisent des envois reprenables et affichent leur progression. Le bucket est public pour que les visiteurs puissent lire les titres publiés ; les fichiers importés sont accessibles par leur URL même si la fiche reste en brouillon. Ne téléverse que des œuvres et visuels que tu es autorisé à diffuser, et n’utilise pas ce bucket pour des fichiers confidentiels. La lecture sélectionne une version VO/VF, mais cette maquette ne transcode pas les fichiers et ne génère pas une échelle de qualités adaptative.

## Limites de stockage

La limite est définie par le forfait et les réglages Storage du projet. D’après la documentation Supabase actuelle, le forfait Free plafonne un fichier à **50 Mo** ; le forfait Pro permet une limite supérieure configurable. Les longs métrages HD demandent beaucoup de stockage et de bande passante ; pour une offre de streaming réelle, prévois un service vidéo adapté qui transcode, segmente et diffuse les fichiers.

- [Documentation Supabase sur les envois reprenables](https://supabase.com/docs/guides/storage/uploads/resumable-uploads)
- [Contrôle d’accès Storage et RLS](https://supabase.com/docs/guides/storage/security/access-control)
- [Limites de taille des fichiers](https://supabase.com/docs/guides/storage/uploads/file-limits)
