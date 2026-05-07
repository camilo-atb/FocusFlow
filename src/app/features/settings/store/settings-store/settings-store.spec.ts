import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SettingsStore } from './settings-store';

describe('SettingsStore', () => {
  let component: SettingsStore;
  let fixture: ComponentFixture<SettingsStore>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SettingsStore]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SettingsStore);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
