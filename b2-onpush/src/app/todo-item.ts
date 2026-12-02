import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Todo } from './todo.store';

@Component({
  selector: 'app-todo-item',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span data-testid="title" [style.text-decoration]="todo().done ? 'line-through' : 'none'">{{ todo().title }}</span>
    <button class="ghost" data-testid="toggle" (click)="toggle.emit(todo().id)">{{ todo().done ? 'Rouvrir' : 'Terminer' }}</button>
  `,
  host: { 'data-testid': 'todo', '[class.done]': 'todo().done' },
})
export class TodoItem {
  readonly todo = input.required<Todo>();
  readonly toggle = output<number>();
}
