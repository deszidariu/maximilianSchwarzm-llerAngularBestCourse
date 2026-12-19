import { Component, ElementRef, HostBinding, HostListener, ViewEncapsulation, inject, input } from '@angular/core';

@Component({
  selector: 'app-control',
  standalone: true,
  imports: [],
  templateUrl: './control.component.html',
  styleUrl: './control.component.css',
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'control',
    // '(click)': 'onClickFF($event)'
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
  label = input.required<string>()
}
