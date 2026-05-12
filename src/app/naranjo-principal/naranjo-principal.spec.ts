import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NaranjoPrincipal } from './naranjo-principal';

describe('NaranjoPrincipal', () => {
  let component: NaranjoPrincipal;
  let fixture: ComponentFixture<NaranjoPrincipal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NaranjoPrincipal],
    }).compileComponents();

    fixture = TestBed.createComponent(NaranjoPrincipal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
