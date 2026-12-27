import { Component, ContentChild, ElementRef, HostBinding, HostListener, ViewEncapsulation, afterNextRender, afterRender, contentChild, inject, input } from '@angular/core';

@Component({
  selector: 'app-control',
  standalone: true,
  imports: [],
  templateUrl: './control.component.html',
  styleUrl: './control.component.css',
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'control',
    '(click)': 'onClickFF()'
  }
})
export class ControlComponent {
  //@HostBinding('class') className = 'control';

  // alternative to '(click)': 'onClick($event)' from host property
  // @HostListener('click', ['$event'])
  // onClick(event: Event) {
  //   alert('Control clicked!');
  // }

  // private el = inject(ElementRef);

  // onClickFF(event: Event) {
  //   alert(this.el);
  // }

  //@ContentChild('input') private control?: ElementRef<HTMLInputElement | HTMLTextAreaElement> | undefined;

  // this contentChild() function is a Signal and it is an alternative to @ContentChild
  private control = contentChild<ElementRef<HTMLInputElement | HTMLTextAreaElement>>('input')

  constructor() {
    // Runs after Angular finishes a render cycle and the DOM has been updated.
    // It is registered again for every future render, so it is not limited to
    // the component's initial rendering. Use it for DOM-dependent work that must
    // happen after Angular updates the view, such as measuring layout or reading
    // element positions.
    // Use it only for browser-side work that must happen after Angular updates the DOM.
    afterRender(() => {
      console.log('after render');
    });

    // Runs only after the next application render, then unregisters itself.
    // Use it for a one-time browser-side operation after the DOM is updated.
    afterNextRender(() => {
      console.log('after next render');
    });
  }

  label = input.required<string>()

  onClickFF() {
    console.log(this.control());
  }
}
