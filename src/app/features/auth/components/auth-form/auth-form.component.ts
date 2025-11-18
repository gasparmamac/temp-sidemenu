import { Component, EventEmitter, inject, OnInit, Output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  IonList,
  IonItem,
  IonInput,
  IonButton,
  IonLabel,
  IonIcon,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { logIn, logInOutline } from 'ionicons/icons';
import { AuthService } from 'src/app/core/auth/auth.service';

@Component({
  selector: 'app-auth-form',
  templateUrl: './auth-form.component.html',
  styleUrls: ['./auth-form.component.scss'],
  standalone: true,
  imports: [
    IonIcon,
    IonLabel,
    IonButton,
    IonInput,
    IonItem,
    IonList,
    ReactiveFormsModule,
  ],
})
export class AuthFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);

  @Output() authFormValue = new EventEmitter();

  authForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  constructor() {
    addIcons({ logInOutline });
  }

  ngOnInit() {}

  login() {
    if (this.authForm.valid) {
      console.log(this.authForm.value);
      this.authFormValue.emit(this.authForm.value);
    }
  }
}
