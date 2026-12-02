# Bug · Le panier ne retient rien

**Temps conseillé : 15 minutes.**

## Contexte
Une boutique avec deux pages : `/catalogue` et `/panier`. L'en-tête (dans `App`) affiche le nombre d'articles. L'état du panier vit dans `CartService`.

## Symptômes signalés
1. Sur le catalogue, on clique « Ajouter » sur deux produits : le compteur de l'en-tête reste à 0.
2. On va sur « Panier » : il est vide.
3. On revient au catalogue : les ajouts précédents sont perdus.

## Ce qu'on attend
- Un seul panier partagé par toute l'application.
- Ne pas modifier les `data-testid`. `npm test` doit passer (`cart.spec.ts` est fixe).
- Bonus : explique en une phrase pourquoi le bug apparaissait.
