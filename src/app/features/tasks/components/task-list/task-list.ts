import { Component, input, output } from '@angular/core';
import { TaskItem } from '../task-item/task-item';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-list',
  imports: [TaskItem],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList {
  tasks = input<Task[]>([]);
  toggleTask = output<string>();
  deleteTask = output<string>();
  focusTask = output<string>();

  onToggle(id: string): void {
    this.toggleTask.emit(id);
  }

  onDelete(id: string): void {
    this.deleteTask.emit(id);
  }
}
