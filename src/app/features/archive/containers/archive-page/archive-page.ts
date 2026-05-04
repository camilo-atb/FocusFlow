import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Sidebar } from '../../../../layout/sidebar/sidebar';
import { Navbar } from '../../../../layout/navbar/navbar';
import { TaskStore } from '../../../tasks/store/task/task.store';
import { FocusSelectorModalComponent } from '../../../focus/components/focus-selector-modal/focus-selector-modal';

@Component({
  selector: 'app-archive-page',
  imports: [Sidebar, Navbar, FocusSelectorModalComponent],
  templateUrl: './archive-page.html',
  styleUrl: './archive-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ArchivePage {
  taskStore = inject(TaskStore);
  router = inject(Router);
  showFocusSelectorModal = signal(false);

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

  restoreTask(id: string) {
    this.taskStore.restoreTask(id);
  }

  deleteTaskPermanently(id: string) {
    this.taskStore.deleteTaskPermanently(id);
  }

}
