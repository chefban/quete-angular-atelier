# Fonctionnalité · Catalogue : filtre, tri, pagination

**Temps conseillé : 40 minutes.**

## Contexte
`ProductTable` affiche 12 produits (`products.ts`). Les templates de `ProductTable` et de `Paginator` sont fournis. Il reste à écrire l'état avec des **signals**.

## Exigences
1. **Filtre** : la saisie filtre sur le nom, sans tenir compte de la casse.
2. **Tri** : un clic sur un en-tête (`name` ou `price`) trie en ordre croissant ; un second clic sur le même en-tête inverse l'ordre ; un clic sur l'autre en-tête repart en croissant. Sans clic, l'ordre d'origine est conservé.
3. **Pagination** : 5 produits par page. `Paginator` reçoit le nombre de pages en input et la page courante en **two-way binding** (`[(page)]`). Les boutons sont désactivés aux extrémités. Le texte affiche « Page X / Y » (« Page 1 / 1 » si aucun résultat).
4. Changer le filtre ou le tri **ramène à la page 1**.
5. Les données de départ ne doivent jamais être modifiées (pas de tri en place sur `PRODUCTS`).

## Règles
- Utilise `signal`, `computed`, `linkedSignal`, `input`, `model`. Pas de RxJS ni de `ngOnChanges`.
- Ne modifie pas les templates, `products.ts` ni `catalogue.spec.ts`.
