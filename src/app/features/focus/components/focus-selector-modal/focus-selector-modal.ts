import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { Task } from '../../../tasks/models/task.model';

@Component({
  selector: 'app-focus-selector-modal',
  templateUrl: './focus-selector-modal.html',
  styleUrl: './focus-selector-modal.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FocusSelectorModalComponent {
  tasks = input.required<Task[]>();
  close = output<void>();
  startFocusSession = output<string[]>();

  selectedTaskIds = signal<string[]>([]);

  pendingTasks = computed(() => this.tasks().filter(task => !task.completed));

  selectedCount = computed(() => this.selectedTaskIds().length);

  toggleTask(taskId: string) {
    this.selectedTaskIds.update(current =>
      current.includes(taskId)
        ? current.filter(id => id !== taskId)
        : [...current, taskId]
    );
  }

  isSelected(taskId: string) {
    return this.selectedTaskIds().includes(taskId);
  }

  handleStartFocusSession() {
    if (!this.selectedTaskIds().length) {
      return;
    }

    this.startFocusSession.emit(this.selectedTaskIds());
  }
}
