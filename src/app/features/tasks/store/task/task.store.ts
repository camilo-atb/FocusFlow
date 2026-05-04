import { Injectable, computed, signal } from '@angular/core';
import { Task } from '../../models/task.model';

@Injectable({ providedIn: 'root' })
export class TaskStore {
  private tasks = signal<Task[]>([]);
  filter = signal<'ALL' | 'PENDING' | 'COMPLETED'>('ALL');
  energyFilter = signal<'ALL' | 'LOW' | 'MED' | 'HIGH'>('ALL');
  selectedTaskId = signal<string | null>(null);
  focusQueue = signal<string[]>([]);
  currentFocusIndex = signal(0);

  // lectura pública: tareas activas (no archivadas)
  tasks$ = computed(() => this.tasks().filter(task => !task.archived));

  archivedTasks = computed(() => this.tasks().filter(task => task.archived));

  hasTasks = computed(() => this.tasks$().length > 0); // valor que se calcula a partir del estado, así evitamos hacer esto en el componente: @if (tasks().length > 0). El computed se actualiza automáticamente cuando el estado de tasks cambia, y devuelve true si hay al menos una tarea, o false si no hay tareas.

  addTask(taskData: { title: string; energy: 'LOW' | 'MED' | 'HIGH'; time: number }) {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title: taskData.title,
      energy: taskData.energy,
      time: taskData.time,
      completed: false,
      archived: false,
    };

    this.tasks.update(current => [...current, newTask]); // Usamos el operador de propagación (spread operation) para crear un nuevo array con las tareas existentes y la nueva tarea, y luego actualizamos el estado de tasks con este nuevo array. Esto es importante para mantener la inmutabilidad del estado, lo que a su vez permite que Angular detecte los cambios y actualice la interfaz de usuario de manera eficiente.
  }

  toggleTask(id: string) {
    this.tasks.update(tasks =>
      tasks.map(task =>
        task.id === id && !task.archived
          ? { ...task, completed: !task.completed } // Si es la tarea buscada se devuelve una nueva tarea con el mismo id y title pero con el estado completado invertido
          : task // Si no es la tarea buscada se devuelve la tarea sin modificar
      )
    );
  }

  deleteTask(id: string) {
    this.tasks.update(tasks =>
      tasks.map(task => (task.id === id ? { ...task, archived: true } : task))
    );

    this.removeFromFocusQueue(id);
  }

  restoreTask(id: string) {
    this.tasks.update(tasks =>
      tasks.map(task => (task.id === id ? { ...task, archived: false } : task))
    );
  }

  deleteTaskPermanently(id: string) {
    this.tasks.update(tasks => tasks.filter(task => task.id !== id));
    this.removeFromFocusQueue(id);
  }

  private removeFromFocusQueue(id: string) { // Método interno para mantener consistente el estado del focus.
    this.focusQueue.update(ids => ids.filter(taskId => taskId !== id)); // quitamos id de la queue

    if (this.selectedTaskId() === id) { // Verificamos si era la tarea actualmente seleccionada para focus, si es así, seleccionamos la siguiente tarea en la queue o dejamos null si no hay más tareas.
      const nextId = this.focusQueue()[0] ?? null; // Obtenemos el siguiente id en la queue después de eliminar la tarea, o null si no hay más tareas
      this.selectedTaskId.set(nextId);
      this.currentFocusIndex.set(0);
    }
  }

  getTaskById(id: string) {
    return this.tasks().find(task => task.id === id) || null;
  }

  setFocusQueue(ids: string[]) {
    const pendingIds = ids.filter(id => {
      const task = this.getTaskById(id);
      return task ? !task.completed && !task.archived : false;
    });

    this.focusQueue.set(pendingIds);
    this.currentFocusIndex.set(0); // Cada vez que se crea una nueva sesión "this.focusQueue.set(pendingIds);" se debe reiniciar el indice
    this.selectedTaskId.set(pendingIds[0] ?? null);
  }

  // ----------------------

  nextFocusTask() {
    const nextIndex = this.currentFocusIndex() + 1;
    this.currentFocusIndex.set(nextIndex);
    const nextTaskId = this.focusQueue()[nextIndex];
    this.selectedTaskId.set(nextTaskId ?? null);
  }

  // ----------------------

  clearFocusQueue() {
    this.focusQueue.set([]);
    this.currentFocusIndex.set(0);
    this.selectedTaskId.set(null);
  }

 // ----------------------

  currentFocusTask = computed(() => {
    const ids = this.focusQueue(); // ids es un array de IDs de tareas que están en la cola de focus. Este array se actualiza cada vez que se llama a setFocusQueue() con un nuevo conjunto de IDs, o cuando se avanza al siguiente task con nextFocusTask() que incrementa el currentFocusIndex.
    const index = this.currentFocusIndex();

    if (!ids.length || index < 0 || index >= ids.length) {
      return null;
    }

    return this.tasks().find(task => task.id === ids[index]) || null;
  });

  // ----------------------

  filteredTasks = computed(() => {
    let tasks = this.tasks$();

    if (this.filter() === 'PENDING') {
      tasks = tasks.filter(task => !task.completed);
    }

    if (this.filter() === 'COMPLETED') {
      tasks = tasks.filter(task => task.completed);
    }

    if (this.energyFilter() !== 'ALL') {
      tasks = tasks.filter(
        task => task.energy === this.energyFilter()
      );
    }

    return tasks;
  });

  // ----------------------

  currentTask = computed(() => {
    const id = this.selectedTaskId();

    if (!id) return null;

    return this.tasks$().find(t => t.id === id) || null;
  });

  // ----------------------

  selectTask(id: string) {
    this.selectedTaskId.set(id);
  }
}
