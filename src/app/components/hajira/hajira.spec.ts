import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Hajira } from './hajira';

describe('Hajira', () => {
  let component: Hajira;
  let fixture: ComponentFixture<Hajira>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Hajira]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Hajira);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
