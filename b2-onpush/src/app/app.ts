import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TodoItem } from './todo-item';
import { TodoStore } from './todo.store';

@Component({
  selector: 'app-root',
  imports: [TodoItem],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main>
      <h1>Mes tâches</h1>
      <form (submit)="add(title); $event.preventDefault()">
        <input #title data-testid="new-title" placeholder="Nouvelle tâche" />
        <button data-testid="add">Ajouter</button>
      </form>
      <p data-testid="remaining">{{ store.remaining() }} restante(s)</p>
      <ul>
        @for (t of store.todos(); track t.id) {
          <li><app-todo-item [todo]="t" (toggle)="store.toggle($event)" /></li>
        }
      </ul>
    </main>
  `,
})
export class App {
  readonly store = inject(TodoStore);
  add(input: HTMLInputElement) {
    const v = input.value.trim();
    if (v) { this.store.add(v); input.value = ''; }
  }
}
