# Bug · Les étoiles ignorent le formulaire

**Temps conseillé : 20 minutes.**

## Contexte
Un formulaire d'avis (`ReviewForm`) utilise un composant maison `<app-star-rating formControlName="rating">` qui implémente `ControlValueAccessor`.

## Symptômes signalés
1. Le formulaire démarre avec une note de 3, mais aucune étoile n'est allumée.
2. Cliquer sur une étoile allume bien les étoiles, mais la valeur affichée sous le formulaire (`rating`) ne change pas.
3. Si on vide la note avec « Effacer » puis qu'on quitte le composant, le message « La note est obligatoire » n'apparaît jamais.

## Ce qu'on attend
- Corriger `star-rating.ts` pour qu'il se comporte comme un vrai contrôle de formulaire : valeur initiale, mise à jour, état *touched*.
- Ne pas modifier `review-form.ts` ni les `data-testid`. `npm test` doit passer (`rating.spec.ts` est fixe).
