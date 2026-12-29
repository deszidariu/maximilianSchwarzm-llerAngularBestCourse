import {
  afterNextRender,
  Component,
  DestroyRef,
  inject,
  viewChild,
} from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { debounceTime } from 'rxjs';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  private form = viewChild.required<NgForm>('form');
  private destoryRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      const savedForm = window.localStorage.getItem('saved-login-form');

      if (savedForm) {
        const loadedFormData = JSON.parse(savedForm);
        const savedEmail = loadedFormData.email;
        setTimeout(() => {
          this.form().setValue({
            email: savedEmail,
            password: ''
          });
        }, 1);
      }

      // update localstorage just if the user makes a pause of 500 milliseconds, then update the localsotrage
      // if the user still typing the localstorage will not be updated,  
      const subscr = this.form().valueChanges?.pipe(debounceTime(500)).subscribe({
        next: (
          value, 
        ) => {
         // console.log(value);
          window.localStorage.setItem(
            'saved-login-form',
            JSON.stringify({ email: value.email }),
          );}
      });

      this.destoryRef.onDestroy(() => {
        subscr?.unsubscribe();
      });
    });
  }

  onSubmit(formData: NgForm) {
    // check if form is valid
    if (formData.form.invalid) {
      console.log('form is invalid %o', formData.form.status);
      return;
    }

    const enteredEmail = formData.form.value.email;
    const enteredPassword = formData.form.value.password;

    console.log(formData.form);
    console.log(enteredEmail, enteredPassword);

    formData.form.reset();
  }
}
