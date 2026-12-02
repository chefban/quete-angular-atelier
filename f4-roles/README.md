# Fonctionnalité · Directive structurelle *appIfRole

**Temps conseillé : 35 minutes.**

## Contexte
`SessionService` expose l'utilisateur connecté dans un signal (`user()`), avec `loginAs(role)` et `logout()`. Le template d'`App` utilise déjà la directive `*appIfRole` ; il reste à l'écrire dans `if-role.directive.ts`.

## Exigences
1. `*appIfRole="'admin'"` affiche le bloc si l'utilisateur connecté a ce rôle. On peut aussi passer un tableau : `*appIfRole="['admin', 'editor']"`.
2. Sans utilisateur connecté, le bloc est masqué.
3. `*appIfRole="'admin'; else denied"` affiche le template `denied` quand l'accès est refusé.
4. Le bloc se met à jour **tout seul** quand l'utilisateur change (connexion, changement de rôle, déconnexion).
5. Si l'accès reste autorisé après un changement d'utilisateur, la vue n'est **pas recréée** (même nœud DOM).
6. Le template reçoit l'utilisateur comme contexte implicite : `*appIfRole="'admin'; let u"` puis `{{ u.name }}`.
7. Bonus : type ce contexte avec `static ngTemplateContextGuard`.

## Règles
- Ne modifie ni `app.ts`, ni `session.service.ts`, ni `roles.spec.ts`.
