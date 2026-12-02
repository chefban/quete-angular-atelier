# Bug · La liste de tâches reste figée

**Temps conseillé : 15 minutes.**

## Contexte
Une petite liste de tâches. L'état vit dans `TodoStore` (un signal), l'affichage d'une ligne dans `TodoItem` (OnPush).

## Symptômes signalés
1. On saisit un titre et on clique « Ajouter » : rien n'apparaît.
2. Les tâches de départ ne se barrent pas quand on clique « Terminer ».
3. Le compteur « restantes » ne change jamais.

## Ce qu'on attend
- Trouver la cause et la corriger avec le moins de changements possible.
- Ne pas retirer `ChangeDetectionStrategy.OnPush` : la correction doit fonctionner avec.
- Ne pas modifier les `data-testid`. `npm test` doit passer (`todo.spec.ts` est fixe).
