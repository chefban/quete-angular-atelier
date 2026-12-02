# Fonctionnalité · Zone admin : guards et resolver

**Temps conseillé : 40 minutes.**

## Contexte
Les pages sont écrites (`pages.ts`), ainsi qu'`AuthService` (utilisateur connecté dans un signal) et `UserApi` (`get(id)` échoue si l'id est inconnu). Il reste à écrire `guards.ts`, à compléter `app.routes.ts`, `app.config.ts` et la redirection après connexion dans `LoginPage`.

## Exigences
1. `/compte` exige d'être connecté. Sinon, redirection vers `/login?returnUrl=/compte` (l'URL demandée, quelle qu'elle soit). Écris `authGuard` (fonctionnel) qui renvoie une `UrlTree`.
2. Après connexion sur `/login`, l'utilisateur arrive sur `returnUrl`, ou sur `/` s'il n'y en a pas.
3. `/admin` affiche `AdminPage`, **chargée en lazy-loading** (`loadComponent`) et réservée au rôle `admin` via un guard **`canMatch`** (`adminGuard`). Pour tout autre visiteur, `/admin` et toute URL sous `/admin/` affichent `ForbiddenPage`, sans changer d'URL.
4. `/admin/utilisateurs/:id` (réservée aux admins) affiche `UserDetailPage`, dont l'input `user` est fourni par un **resolver** (`userResolver`) qui appelle `UserApi.get(id)`.
5. Si l'utilisateur est introuvable, le resolver redirige vers `/admin`.

## Règles
- Ne modifie ni `pages.ts` (sauf la méthode `login` de `LoginPage`), ni `auth.service.ts`, `user-api.ts`, `admin.spec.ts`.
