import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Sidebar } from '../../../../layout/sidebar/sidebar';
import { Navbar } from '../../../../layout/navbar/navbar';
import { EmptyState } from '../../components/empty-state/empty-state';
import { TaskStore } from '../../store/task/task.store';
import { TaskList } from '../../components/task-list/task-list';
import { Router } from '@angular/router';
import { FocusSelectorModalComponent } from '../../../focus/components/focus-selector-modal/focus-selector-modal';
import { TemplateModal } from '../../components/template-modal/template-modal';
// Smart (container) component que se encarga de manejar la lógica y el estado de la página de tareas. Este componente utiliza el servicio TaskStore para gestionar las tareas, y proporciona una función onCreateTask() que se llama cuando el usuario hace clic en el botón para crear una nueva tarea. Además, este componente es responsable de renderizar la interfaz de usuario utilizando los componentes Sidebar, Navbar y EmptyState.
@Component({
  selector: 'app-task-page',
  imports: [Sidebar, Navbar, EmptyState, TaskList, FocusSelectorModalComponent, TemplateModal],
  templateUrl: './task-page.html',
  styleUrl: './task-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskPage {
  taskStore = inject(TaskStore);
  router = inject(Router);
  showFocusSelectorModal = signal(false);
  showFocusBlockedModal = signal(false);
  showTemplatesModal = signal(false);
  newTaskTitle = '';
  isCreating = false;

  selectedEnergy: 'LOW' | 'MED' | 'HIGH' = 'LOW';
  selectedTime = 15;

  onCreateTask() {
    if (this.newTaskTitle.trim()) {
      this.taskStore.addTask({
        title: this.newTaskTitle,
        energy: this.selectedEnergy,
        time: this.selectedTime
      });

      this.newTaskTitle = '';
      this.isCreating = false;
    }
  }

  onToggleTask(id: string) {
    this.taskStore.toggleTask(id);
  }

  onStartCreatingTask(value: boolean) {
    this.isCreating = value;
  }

  onDeleteTask(id: string) {
    this.taskStore.deleteTask(id);
  }

  onFocusTask(id: string) {
    const task = this.taskStore.getTaskById(id);

    if (!task || task.completed) {
      this.showFocusBlockedModal.set(true);
      return;
    }

    this.taskStore.setFocusQueue([id]);
    this.router.navigate(['/focus']);
  }

  openFocusSelector() {
    this.showFocusSelectorModal.set(true);
  }

  closeFocusSelectorModal() {
    this.showFocusSelectorModal.set(false);
  }

  startFocusSession(taskIds: string[]) {
    if (!taskIds.length) {
      return;
    }

    this.taskStore.setFocusQueue(taskIds);
    this.closeFocusSelectorModal();
    this.router.navigate(['/focus']);
  }

  closeFocusBlockedModal() {
    this.showFocusBlockedModal.set(false);
  }

  openTemplates() {
    this.showTemplatesModal.set(true);
  }

  closeTemplates() {
    this.showTemplatesModal.set(false);
  }

  onTemplateSelected(template: any) {
    this.taskStore.addTask(template);
    // this.closeTemplates();
  }
}
