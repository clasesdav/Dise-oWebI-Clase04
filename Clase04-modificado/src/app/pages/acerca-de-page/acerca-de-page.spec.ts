import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AcercaDePage } from './acerca-de-page';

describe('AcercaDePage', () => {
  let component: AcercaDePage;
  let fixture: ComponentFixture<AcercaDePage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AcercaDePage],
    }).compileComponents();

    fixture = TestBed.createComponent(AcercaDePage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
