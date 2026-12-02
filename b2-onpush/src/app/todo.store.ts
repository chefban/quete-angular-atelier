import { Injectable, computed, signal } from '@angular/core';

export interface Todo { id: number; title: string; done: boolean; }

@Injectable({ providedIn: 'root' })
export class TodoStore {
  private nextId = 3;
  private readonly _todos = signal<Todo[]>([
    { id: 1, title: 'Relire le cours Signals', done: false },
    { id: 2, title: 'Faire un examen blanc', done: false },
  ]);

  readonly todos = this._todos.asReadonly();
  readonly remaining = computed(() => this._todos().filter(t => !t.done).length);

  add(title: string) {
    this._todos.update(list => {
      list.push({ id: this.nextId++, title, done: false });
      return list;
    });
  }

  toggle(id: number) {
    this._todos.update(list => {
      const todo = list.find(t => t.id === id);
      if (todo) todo.done = !todo.done;
      return list;
    });
  }
}
