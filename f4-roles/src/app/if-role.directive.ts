import { Directive, TemplateRef, input } from '@angular/core';
import { Role, User } from './session.service';

export interface IfRoleContext { $implicit: User; }

@Directive({ selector: '[appIfRole]' })
export class IfRole {
  readonly appIfRole = input.required<Role | Role[]>();
  readonly appIfRoleElse = input<TemplateRef<unknown> | null>(null);

  // TODO exigences 1 à 7
}
