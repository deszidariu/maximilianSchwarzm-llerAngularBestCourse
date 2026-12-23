import { AfterViewInit, Component, ElementRef, OnInit, output, ViewChild, viewChild } from '@angular/core';
import { ButtonComponent } from '../../../shared/button/button.component';
import { ControlComponent } from '../../../shared/control/control.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-new-ticket',
  standalone: true,
  imports: [ButtonComponent, ControlComponent, FormsModule],
  templateUrl: './new-ticket.component.html',
  styleUrl: './new-ticket.component.css'
})
export class NewTicketComponent implements OnInit, AfterViewInit {
  // ViewChild is used to get a reference to the form element in the template.
  // to take multiple references of the form element, we can use ViewChildren instead of ViewChild.
  @ViewChild('form') private form?: ElementRef<HTMLFormElement>;

  add = output<{title: string; text: string}>();

  enteredTitle = '';
  enteredText = ''

  // viewChild() function is used to get a reference to the form element in the template.
  // can replace the @ViewChild decorator with viewChild() function to get a reference to the form element in the template.
  // it is a Signal function that returns a Signal of the form element.
  //
  // also here to select multiple references of the form element, we can use viewChildren() function instead of viewChild() function.
  //private form = viewChild.required<ElementRef<HTMLFormElement>>('form');

  ngOnInit() {
    console.log('ON INIT');
    console.log(this.form?.nativeElement);
  }

  ngAfterViewInit() {
    console.log('AFTER VIEW INIT')
    console.log(this.form?.nativeElement);
  }

  onSubmit() {
    this.add.emit({title: this.enteredTitle, text: this.enteredText});
    console.log('Title:', this.enteredTitle);
    console.log('Ticket Text:', this.enteredText);
    this.form?.nativeElement.reset();
  }
}
