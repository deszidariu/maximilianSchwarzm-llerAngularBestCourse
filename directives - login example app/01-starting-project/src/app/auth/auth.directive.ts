import { Directive, effect, inject, input, TemplateRef, ViewContainerRef } from '@angular/core';
import { Permission } from './auth.model';
import { AuthService } from './auth.service';

// AuthDirective is a structural directive
@Directive({
  selector: '[appAuth]',
  standalone: true,
})
export class AuthDirective {
  userType = input.required<Permission>({ alias: 'appAuth' });
  private authService = inject(AuthService);

  // - What: TemplateRef is a reference to the content inside <ng-template> and to the <ng-template>.
  //    TemplateRef gives you access to the content of the template 
  // - Why: It gives this directive access to that content without displaying it.s
  private templateRef = inject(TemplateRef);

  // - What: ViewContainerRef is a reference to the place in DOM where this tempalte is being used.
  //    ViewContainerRef gives you access to the place in the DOM where this directive is being used.
  // - Why: It lets the directive add or remove the template's content.
  private viewContainerRef = inject(ViewContainerRef);

  constructor() {
    // this effect function runs some code whenever some Signal value changes
    // Angular will set up subscriptions for activePermission and userType
    // and re-execute that code whenever eather of this two values changes
    effect(() => {
      if (this.authService.activePermission() === this.userType()) {
        // tells Angular to render some new content into certain place in the DOM
        this.viewContainerRef.createEmbeddedView(this.templateRef);
      } else {
        this.viewContainerRef.clear();
      }
    });
  }
}
