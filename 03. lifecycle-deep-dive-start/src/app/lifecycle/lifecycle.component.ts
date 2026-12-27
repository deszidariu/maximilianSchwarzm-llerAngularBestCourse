import {
  Component,
  Input,
  OnInit,
  OnChanges,
  DoCheck,
  AfterContentInit,
  AfterContentChecked,
  AfterViewInit,
  AfterViewChecked,
  OnDestroy,
  SimpleChanges,
} from '@angular/core';

@Component({
  selector: 'app-lifecycle',
  standalone: true,
  imports: [],
  templateUrl: './lifecycle.component.html',
  styleUrl: './lifecycle.component.css',
})
export class LifecycleComponent
  implements
    OnInit,
    OnChanges,
    DoCheck,
    AfterContentInit,
    AfterContentChecked,
    AfterViewInit,
    AfterViewChecked,
    OnDestroy
{
  @Input() text?: string;

  // Runs when Angular creates this component instance; this is the class constructor,
  // not a lifecycle hook. Use it for dependency injection and basic initialization.
  // Angular has not set the inputs yet, so use ngOnInit/ngOnChanges for input-dependent work.
  constructor() {
    console.log('CONSTRUCTOR');

    // The @Input value has not been assigned yet.
    console.log('CONSTRUCTOR - text:', this.text);
  }

  // Runs once per component instance after all initial inputs are set, before its
  // template is initialized. Use it for one-time setup that depends on initial inputs.
  ngOnInit() {
    console.log('ngOnInit');

    // The @Input value is available here.
    console.log('ngOnInit - text:', this.text);
  }

  // Runs when Angular sets or updates an input, before this component's template
  // is checked (and before ngOnInit on the first pass). Use SimpleChanges to react
  // to input changes on this component instance.
  ngOnChanges(changes: SimpleChanges) {
    console.log('ngOnChanges');
    console.log(changes);
  }

  // Runs before Angular checks this component's template, on every check. Use it
  // only when you need custom checking/updating beyond normal change detection;
  // it is frequent, so avoid it where possible and keep any checks inexpensive.
  ngDoCheck() {
    console.log('ngDoCheck');
  }

  // Runs once after this instance's projected content (content supplied between
  // its tags) is initialized. Use it to read content queries; changing bound state
  // here can cause ExpressionChangedAfterItHasBeenCheckedError.
  ngAfterContentInit() {
    console.log('ngAfterContentInit');
  }

  // Runs on every check of this instance's projected content. Use only when you
  // need to inspect content-query results after checks; it is frequent, so avoid
  // it where possible. Changing bound state can cause
  // ExpressionChangedAfterItHasBeenCheckedError.
  ngAfterContentChecked() {
    console.log('ngAfterContentChecked');
  }

  // Runs once after this instance's own template and view children are initialized.
  // Use it to read view queries; changing bound state here can cause
  // ExpressionChangedAfterItHasBeenCheckedError.
  ngAfterViewInit() {
    console.log('ngAfterViewInit');
  }

  // Runs on every check of this instance's own view and view children. Use only
  // when you need to inspect view-query results after checks; it is frequent, so
  // avoid it where possible. Changing bound state can cause
  // ExpressionChangedAfterItHasBeenCheckedError.
  ngAfterViewChecked() {
    console.log('ngAfterViewChecked');
  }

  // Runs once just before this instance is destroyed (for example, when removed
  // by @if or navigation). Use it to clean up instance-owned subscriptions,
  // timers, listeners, or other resources.
  ngOnDestroy() {
    console.log('ngOnDestroy');
  }
}
