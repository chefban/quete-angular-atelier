# Bug · La fiche produit ne suit pas l'URL

**Temps conseillé : 15 minutes.**

## Contexte
Une route `produits/:id` affiche `ProductDetail`. Un lien « Produit suivant » mène à `produits/<id + 1>`.

## Symptômes signalés
1. On ouvre `/produits/1` : la fiche du clavier s'affiche correctement.
2. On clique « Produit suivant » : l'URL devient `/produits/2`, mais la fiche affiche toujours le clavier.
3. Un rechargement de la page affiche le bon produit.

## Ce qu'on attend
- La fiche doit toujours correspondre à l'URL, sans recharger la page et sans recréer le composant artificiellement (pas de `onSameUrlNavigation`, pas de `routeReuseStrategy`).
- Tu peux modifier `product-detail.ts` et `app.config.ts`.
- Ne pas modifier les `data-testid`. `npm test` doit passer (`detail.spec.ts` est fixe).
