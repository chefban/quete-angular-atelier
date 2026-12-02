# Fonctionnalité · Autocomplétion de villes

**Temps conseillé : 35 minutes.**

## Contexte
Le template de `CitySearch` et une fausse API (`fake-backend.ts`, route `GET /api/cities?q=…`) sont fournis. Il reste à écrire la logique TypeScript dans `city.service.ts` et `city-search.ts`.

## Exigences
1. `CityService.search(term)` appelle `GET /api/cities` avec le paramètre de requête `q` (exemple : `/api/cities?q=par`) et renvoie un `Observable<City[]>`.
2. La saisie est temporisée de **300 ms**, les espaces autour sont ignorés, et une valeur identique à la précédente ne relance rien.
3. Sous **2 caractères**, aucune requête n'est envoyée et la liste est vide.
4. Une nouvelle saisie **annule** la requête précédente encore en cours.
5. Pendant une requête, `loading()` vaut `true` (le template affiche « Chargement… »).
6. Si l'API échoue, afficher « Service indisponible » et une liste vide ; la recherche suivante doit fonctionner et effacer le message.

## Règles
- Ne modifie pas le template, `fake-backend.ts` ni `cities.spec.ts`.
- `npm test` doit passer. Dans l'application, tape `err` pour simuler une panne.
