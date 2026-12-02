# Fonctionnalité · Formulaire d'inscription validé

**Temps conseillé : 40 minutes.**

## Contexte
Le template de `SignupForm` est fourni avec tous les messages d'erreur. `UserApi` (déjà écrit) expose `isTaken(username): Observable<boolean>` et `register(data): Observable<void>`. Il reste à construire le `FormGroup` et la logique d'envoi.

## Exigences
1. Contrôles typés et non nuls : `username`, `email`, `passwords` (groupe imbriqué avec `password` et `confirm`), `terms` (booléen).
2. `username` : obligatoire, 3 caractères minimum, et **validateur asynchrone** qui appelle `UserApi.isTaken()` 400 ms après la dernière frappe ; erreur `taken` si le pseudo existe.
3. `email` : obligatoire, format e-mail.
4. `password` : obligatoire, 8 caractères minimum. Le groupe `passwords` porte l'erreur `passwordMismatch` si `confirm` diffère.
5. `terms` doit être coché (`Validators.requiredTrue`).
6. Au clic sur « Créer mon compte » : si le formulaire est invalide, **toutes** les erreurs s'affichent ; sinon appeler `register()` avec `{ username, email, password }` (sans `confirm` ni `terms`), puis afficher le message de succès et **réinitialiser** le formulaire.
7. Le bouton est désactivé pendant l'envoi.

## Règles
- Ne modifie ni le template, ni `user-api.ts`, ni `signup.spec.ts`. Pseudos déjà pris : `admin`, `ada`.
