import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Speach } from './speach';

describe('Speach', () => {
  let component: Speach;
  let fixture: ComponentFixture<Speach>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Speach]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Speach);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
