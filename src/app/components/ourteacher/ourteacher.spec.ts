import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ourteacher } from './ourteacher';

describe('Ourteacher', () => {
  let component: Ourteacher;
  let fixture: ComponentFixture<Ourteacher>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ourteacher]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ourteacher);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
