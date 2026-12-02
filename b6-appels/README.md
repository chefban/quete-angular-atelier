# Bug · Le tableau de bord appelle l'API en boucle

**Temps conseillé : 20 minutes.**

## Contexte
Un tableau de bord affiche le profil (`GET /api/me`) et la liste des projets (`GET /api/projects`). Une fausse API (`fake-backend.ts`) répond localement et compte les appels reçus, affichés en bas de page.

## Symptômes signalés
1. Au chargement, le compteur indique 3 appels à `/api/me` au lieu d'un.
2. Le compteur d'appels à `/api/projects` ne cesse d'augmenter, encore plus vite quand on clique sur « Rafraîchir le compteur ».

## Ce qu'on attend
- Un seul appel à `/api/me` et un seul à `/api/projects` pour un affichage.
- L'affichage reste identique (nom, e-mail, rôle, projets).
- Ne pas modifier `fake-backend.ts` ni les `data-testid`. `npm test` doit passer (`dashboard.spec.ts` est fixe).
