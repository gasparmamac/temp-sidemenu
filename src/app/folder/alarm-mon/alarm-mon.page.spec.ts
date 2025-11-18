import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AlarmMonPage } from './alarm-mon.page';

describe('AlarmMonPage', () => {
  let component: AlarmMonPage;
  let fixture: ComponentFixture<AlarmMonPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AlarmMonPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
