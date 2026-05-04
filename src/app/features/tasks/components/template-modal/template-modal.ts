import { Component, output } from '@angular/core';
import { TaskTemplate } from '../../models/task.template';

@Component({
  selector: 'app-template-modal',
  imports: [],
  templateUrl: './template-modal.html',
  styleUrl: './template-modal.css',
})
export class TemplateModal {
  close = output<void>();
  selectTemplate = output<TaskTemplate>();

  templates: TaskTemplate[] = [
    { title: 'Deep Work Session', energy: 'HIGH', time: 45 },
    { title: 'Quick Task', energy: 'LOW', time: 15 },
    { title: 'Study Session', energy: 'MED', time: 30 }
  ]

  onSelect (template: TaskTemplate) {
    this.selectTemplate.emit(template);
    this.close.emit();
  }

  onClose() {
    this.close.emit();
  }
}
