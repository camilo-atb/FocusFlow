import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { TaskStore } from '../../../tasks/store/task/task.store';
import { CommonModule } from '@angular/common';

type TimerMode = 'COUNTDOWN' | 'STOPWATCH';

interface PersistedTimerState {
  timerMode: TimerMode;
  duration: number;
  endTime: number | null;
  stopwatchStartTime: number | null;
  stopwatchElapsed: number;
  isRunning: boolean;
}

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
  private readonly destroyRef = inject(DestroyRef);
  private readonly timerStorageKey = 'focus-page-timer';
  private timerIntervalId: ReturnType<typeof setInterval> | null = null;

  timerMode: TimerMode = 'COUNTDOWN';

  duration = 25 * 60; // Duración del temporizador en segundos (25 minutos)

  timeLeft = signal(this.duration); // Tiempo restante en segundos
  private timerEndTime = signal<number | null>(null);
  private stopwatchElapsed = signal(0);
  private stopwatchStartTime = signal<number | null>(null);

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

  constructor() {
    this.restoreTimerState();

    this.destroyRef.onDestroy(() => {
      this.stopTimerInterval();
    });
  }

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
    if (this.isRunning()) return;

    if (this.timerMode === 'COUNTDOWN') {
      const remainingSeconds = this.getCountdownRemainingSeconds();
      const nextDuration = remainingSeconds > 0 ? remainingSeconds : this.duration;

      this.timeLeft.set(nextDuration);
      this.timerEndTime.set(Date.now() + (nextDuration * 1000));
    } else if (!this.stopwatchStartTime()) {
      this.stopwatchStartTime.set(Date.now());
      this.timeLeft.set(this.getStopwatchElapsedSeconds());
    }

    this.isRunning.set(true);
    this.persistTimerState();
    this.startTimerInterval();
  }

  pauseTimer() {
    this.stopTimerInterval();
    this.isRunning.set(false);

    if (this.timerMode === 'COUNTDOWN') {
      this.timeLeft.set(this.getCountdownRemainingSeconds());
      this.timerEndTime.set(null);
    } else {
      this.stopwatchElapsed.set(this.getStopwatchElapsedSeconds());
      this.stopwatchStartTime.set(null);
      this.timeLeft.set(this.stopwatchElapsed());
    }

    this.persistTimerState();
  }

  resetTimer() {
    this.pauseTimer();
    if (this.timerMode === 'STOPWATCH') {
      this.timeLeft.set(0);
      this.stopwatchElapsed.set(0);
      this.stopwatchStartTime.set(null);
      this.timerEndTime.set(null);
    } else {
      this.timeLeft.set(this.duration);
      this.timerEndTime.set(null);
    }

    this.persistTimerState();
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

  setMode(mode: TimerMode) {
    this.timerMode = mode;
    if (mode === 'STOPWATCH') {
      this.pauseTimer();
      this.timeLeft.set(0);
      this.stopwatchElapsed.set(0);
      this.stopwatchStartTime.set(null);
      this.timerEndTime.set(null);
    } else {
      this.resetTimer();
    }

    this.persistTimerState();
  }

  private startTimerInterval() {
    if (this.timerIntervalId) return;

    this.timerIntervalId = setInterval(() => {
      if (this.timerMode === 'COUNTDOWN') {
        const remainingSeconds = this.getCountdownRemainingSeconds();
        this.timeLeft.set(remainingSeconds);

        if (remainingSeconds <= 0) {
          this.isRunning.set(false);
          this.stopTimerInterval();
          this.sessionCompleted.set(true);
          this.finishTask();
        }
      }

      if (this.timerMode === 'STOPWATCH') {
        this.timeLeft.set(this.getStopwatchElapsedSeconds());
      }

      this.persistTimerState();
    }, 1000);
  }

  private stopTimerInterval() {
    if (this.timerIntervalId) {
      clearInterval(this.timerIntervalId);
      this.timerIntervalId = null;
    }
  }

  private getCountdownRemainingSeconds() {
    const endTime = this.timerEndTime();

    if (!endTime) {
      return this.timeLeft();
    }

    return Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
  }

  private getStopwatchElapsedSeconds() {
    const baseElapsed = this.stopwatchElapsed();
    const startTime = this.stopwatchStartTime();

    if (!startTime) {
      return baseElapsed;
    }

    return Math.max(0, Math.floor((Date.now() - startTime) / 1000) + baseElapsed);
  }

  private restoreTimerState() {
    try {
      const rawState = localStorage.getItem(this.timerStorageKey);

      if (!rawState) {
        this.timeLeft.set(this.duration);
        return;
      }

      const parsedState = JSON.parse(rawState) as Partial<PersistedTimerState>;

      if (parsedState.timerMode === 'COUNTDOWN' || parsedState.timerMode === 'STOPWATCH') {
        this.timerMode = parsedState.timerMode;
      }

      if (typeof parsedState.duration === 'number' && parsedState.duration > 0) {
        this.duration = parsedState.duration;
      }

      if (this.timerMode === 'COUNTDOWN') {
        this.timerEndTime.set(typeof parsedState.endTime === 'number' ? parsedState.endTime : null);
        const remainingSeconds = this.getCountdownRemainingSeconds();
        this.timeLeft.set(this.timerEndTime() ? remainingSeconds : this.duration);

        if (parsedState.isRunning && this.timerEndTime() && remainingSeconds > 0) {
          this.isRunning.set(true);
          this.startTimerInterval();
        }

        if (!parsedState.isRunning || remainingSeconds <= 0) {
          this.isRunning.set(false);
        }

        return;
      }

      const elapsedSeconds = typeof parsedState.stopwatchElapsed === 'number'
        ? Math.max(0, parsedState.stopwatchElapsed)
        : 0;

      this.stopwatchElapsed.set(elapsedSeconds);
      const restoredStartTime = typeof parsedState.stopwatchStartTime === 'number'
        ? parsedState.stopwatchStartTime
        : (parsedState.isRunning ? Date.now() : null);

      this.stopwatchStartTime.set(restoredStartTime);
      this.timeLeft.set(this.getStopwatchElapsedSeconds());

      if (parsedState.isRunning) {
        this.isRunning.set(true);
        this.startTimerInterval();
      } else {
        this.isRunning.set(false);
      }
    } catch {
      this.timeLeft.set(this.duration);
      this.timerEndTime.set(null);
      this.stopwatchElapsed.set(0);
      this.stopwatchStartTime.set(null);
      this.isRunning.set(false);
    }
  }

  private persistTimerState() {
    try {
      const state: PersistedTimerState = {
        timerMode: this.timerMode,
        duration: this.duration,
        endTime: this.timerEndTime(),
        stopwatchStartTime: this.stopwatchStartTime(),
        stopwatchElapsed: this.stopwatchElapsed(),
        isRunning: this.isRunning(),
      };

      localStorage.setItem(this.timerStorageKey, JSON.stringify(state));
    } catch {
      // Ignore storage errors so the timer keeps working even if persistence is unavailable.
    }
  }

}
// ng g c features/tasks/containers/task-page --standalone
