import { Component, output } from '@angular/core';

// Componente Dumb (presentacionales) Este componente se encarga únicamente de mostrar la interfaz de usuario para el estado vacío de la página de tareas. No tiene lógica de negocio ni estado propio, sino que emite un evento createTask cuando el usuario hace clic en el botón para crear una nueva tarea. Este evento es manejado por el componente padre (TaskPage) para realizar la acción correspondiente.

@Component({
  selector: 'app-empty-state',
  imports: [],
  templateUrl: './empty-state.html',
  styleUrl: './empty-state.css',
})
export class EmptyState {
  createTask = output<void>();
  isCreatingTask = output<boolean>();
  seeTemplates = output<void>();

  onCreateTask() {
    this.createTask.emit();
  }

  startCreatingTask() {
    this.isCreatingTask.emit(true); // el hijo “grita”: "¡hey padre! quiero empezar a crear una tarea"
  }
}
