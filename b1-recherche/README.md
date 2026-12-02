# Bug · La recherche mélange les résultats

**Temps conseillé : 20 minutes.**

## Contexte
Une page de recherche de livres. La saisie est temporisée (300 ms), puis `BookService.search()` interroge une API simulée. Plus le terme est court, plus l'API met de temps à répondre.

## Symptômes signalés
1. Tape vite `an` puis `ang` : la liste affiche d'abord les résultats de `ang`, puis ceux de `an` les remplacent.
2. Tape `zz` (le service renvoie une erreur pour ce terme) : le message « Recherche impossible » s'affiche. Ensuite, plus aucune recherche ne fonctionne, même `angular`.
3. Quand une nouvelle recherche réussit, le message d'erreur doit disparaître.

## Ce qu'on attend
- Corriger `src/app/search.ts`. Le template et `book.service.ts` sont corrects.
- Ne pas modifier les `data-testid` du template.
- `npm test` doit passer (le fichier `search.spec.ts` contient les tests d'acceptation : ne le modifie pas).
