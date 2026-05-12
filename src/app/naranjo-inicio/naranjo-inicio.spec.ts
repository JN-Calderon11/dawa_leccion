import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NaranjoInicio } from './naranjo-inicio';

describe('NaranjoInicio', () => {
  let component: NaranjoInicio;
  let fixture: ComponentFixture<NaranjoInicio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NaranjoInicio],
    }).compileComponents();

    fixture = TestBed.createComponent(NaranjoInicio);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
