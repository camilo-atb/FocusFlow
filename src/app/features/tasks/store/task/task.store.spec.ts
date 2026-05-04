import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaskStore } from './task.store';

describe('TaskStore', () => {
  let component: TaskStore;
  let fixture: ComponentFixture<TaskStore>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskStore]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TaskStore);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
