import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-google-pill',
  templateUrl: './google-pill.component.html',
  styleUrls: ['./google-pill.component.scss'],
})
export class GooglePillComponent implements OnInit {
  loginWithGoogle() {
    console.log('Google login initiated');
  }

  constructor() {}

  ngOnInit() {}
}
