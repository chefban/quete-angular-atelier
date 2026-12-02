# Fonctionnalité · Intercepteurs HTTP : jeton, retry, erreurs

**Temps conseillé : 40 minutes.**

## Contexte
`AuthStore` garde un jeton (signal `token()`), `Notifier` affiche un message global. Une fausse API locale répond à `/api/profile` (401 sans jeton), `/api/flaky` (échoue deux fois sur trois) et `/api/down` (toujours 503). L'interface est écrite ; il reste à écrire `interceptors.ts` et à l'enregistrer dans `app.config.ts`.

## Exigences
1. **`authInterceptor`** : si un jeton existe, ajoute l'en-tête `Authorization: Bearer <jeton>` aux requêtes dont l'URL commence par `/api`. Jamais vers une autre origine.
2. **`retryInterceptor`** : pour les requêtes **GET** en échec avec un statut **≥ 500**, retente jusqu'à **2 fois**, avec **300 ms** d'attente entre deux essais. Aucune nouvelle tentative pour les autres méthodes ni pour les statuts 4xx.
3. **`errorInterceptor`** :
   - sur **401** : appelle `AuthStore.logout()` et navigue vers `/login` ;
   - sur statut **≥ 500** (une fois toutes les tentatives épuisées) : `Notifier.show('Erreur serveur, réessaie plus tard.')`, **une seule fois** par requête ;
   - dans tous les cas, l'erreur est renvoyée à l'appelant.
4. Exporte `apiInterceptors`, le tableau des trois intercepteurs **dans le bon ordre**, et enregistre-le dans `app.config.ts` avant `fakeBackend`.

## Règles
- Ne modifie ni `fake-backend.ts`, ni `auth.store.ts`, `notifier.ts`, `app.ts`, `interceptors.spec.ts`.
