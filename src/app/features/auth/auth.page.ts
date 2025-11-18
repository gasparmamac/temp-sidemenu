import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonText,
  IonList,
  IonItem,
  IonLabel,
} from '@ionic/angular/standalone';
import { AuthFormComponent } from './components/auth-form/auth-form.component';
import { GooglePillComponent } from './components/google-pill/google-pill.component';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.page.html',
  styleUrls: ['./auth.page.scss'],
  standalone: true,
  imports: [
    IonLabel,
    IonItem,
    IonList,
    IonText,
    IonContent,
    CommonModule,
    AuthFormComponent,
    GooglePillComponent,
  ],
})
export class AuthPage implements OnInit {
  formValue: { email: string; password: string } = { email: '', password: '' };
  constructor() {}

  ngOnInit() {}
}
