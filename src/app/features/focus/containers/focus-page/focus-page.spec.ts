import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FocusPage } from './focus-page';

describe('FocusPage', () => {
  let component: FocusPage;
  let fixture: ComponentFixture<FocusPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FocusPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FocusPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
