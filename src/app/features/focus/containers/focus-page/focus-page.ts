import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { TaskStore } from '../../../tasks/store/task/task.store';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-focus-page',
  imports: [CommonModule],
  templateUrl: './focus-page.html',
  styleUrl: './focus-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FocusPage {
  taskStore = inject(TaskStore);
  router = inject(Router);
  timerMode: 'COUNTDOWN' | 'STOPWATCH' = 'COUNTDOWN';

  duration = 25 * 60; // Duración del temporizador en segundos (25 minutos)

  timeLeft = signal(this.duration); // Tiempo restante en segundos

  intervalId: any = null; // ID del intervalo para el temporizador

  isRunning = signal(false); // Indica si el temporizador está en marcha
  sessionCompleted = signal(false);

  focusQueueSize = computed(() => this.taskStore.focusQueue().length);
  currentFocusStep = computed(() =>
    this.focusQueueSize() > 0 ? this.taskStore.currentFocusIndex() + 1 : 0
  );
  progressPercentage = computed(() => {
    const total = this.focusQueueSize();
    if (!total) {
      return 0;
    }

    return (this.currentFocusStep() / total) * 100;
  });

  dndActive = true;
  notificationsMuted = true;
  synced = true;

  currentFocusTask() {
    return this.taskStore.currentFocusTask();
  }

  finishTask(){
    const task = this.taskStore.currentFocusTask();

    if (task) {
      this.taskStore.toggleTask(task.id);
      this.taskStore.nextFocusTask();
      this.resetTimer();

      if (!this.taskStore.currentFocusTask()) {
        this.taskStore.clearFocusQueue();
        this.sessionCompleted.set(true);
      }
    }
  }

  returnToDashboard() {
    this.taskStore.clearFocusQueue();
    this.router.navigate(['/tasks']);
  }

  getEnergyClass(energy: 'LOW' | 'MED' | 'HIGH' | undefined) {
    switch (energy) {
      case 'LOW':
        return 'bg-green-100 text-green-700';
      case 'MED':
        return 'bg-yellow-100 text-yellow-700';
      case 'HIGH':
        return 'bg-red-100 text-red-700';
      default:
        return '';
    }
  }

  getEnergyIcon(energy: 'LOW' | 'MED' | 'HIGH' | undefined) {
    switch (energy) {
      case 'LOW':
        return 'check_circle';
      case 'MED':
        return 'bolt';
      case 'HIGH':
        return 'bolt';
      default:
        return 'bolt';
    }
  }

  startTimer() {
    if (this.intervalId) return;

    this.isRunning.set(true);

    this.intervalId = setInterval(() => {
      if (this.timerMode === 'COUNTDOWN') {
        this.timeLeft.update(t => t <= 1 ? 0 : t - 1);
      }

      if (this.timerMode === 'STOPWATCH') {
        this.timeLeft.update(t => t + 1);
      }
    }, 1000);
  }

  pauseTimer() {
    clearInterval(this.intervalId);
    this.intervalId = null;
    this.isRunning.set(false);
  }

  resetTimer() {
    this.pauseTimer();
    if (this.timerMode === 'STOPWATCH') {
      this.timeLeft.set(0);
    } else {
      this.timeLeft.set(this.duration);
    }
  }

  formatTime(seconds: number) {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min}:${sec.toString().padStart(2, '0')}`;
  }

  setDuration(minutes: number) {
    this.duration = minutes * 60;
    this.resetTimer();
  }

  setMode(mode: 'COUNTDOWN' | 'STOPWATCH') {
    this.timerMode = mode;
    if (mode === 'STOPWATCH') {
      this.pauseTimer();
      this.timeLeft.set(0);
    } else {
      this.resetTimer();
    }
  }

}
