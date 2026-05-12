import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NaranjoLogin } from './naranjo-login';

describe('NaranjoLogin', () => {
  let component: NaranjoLogin;
  let fixture: ComponentFixture<NaranjoLogin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NaranjoLogin],
    }).compileComponents();

    fixture = TestBed.createComponent(NaranjoLogin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
