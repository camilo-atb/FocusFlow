import { ChangeDetectionStrategy, Component, output } from '@angular/core';
import { TaskTemplate } from '../../models/task.template';

@Component({
  selector: 'app-template-modal',
  imports: [],
  templateUrl: './template-modal.html',
  styleUrl: './template-modal.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TemplateModal {
  close = output<void>();
  selectTemplate = output<TaskTemplate>();

  readonly templates: TaskTemplate[] = [
    { title: 'Quick Task', energy: 'LOW', time: 15 },
    { title: 'Study Session', energy: 'MED', time: 30 }
    ,{ title: 'Deep Work Session', energy: 'HIGH', time: 60 }
  ]

  getEnergyLabel(energy: TaskTemplate['energy']) {
    switch (energy) {
      case 'LOW':
        return 'Light effort';
      case 'MED':
        return 'Balanced load';
      case 'HIGH':
        return 'Deep focus';
    }
  }

  getEnergySummary(energy: TaskTemplate['energy']) {
    switch (energy) {
      case 'LOW':
        return 'Best for low-friction tasks you can clear quickly.';
      case 'MED':
        return 'A steady middle ground for tasks that need attention.';
      case 'HIGH':
        return 'For sessions that deserve full attention and fewer interruptions.';
    }
  }

  onSelect (template: TaskTemplate) {
    this.selectTemplate.emit(template);
    this.close.emit();
  }

  onClose() {
    this.close.emit();
  }
}
