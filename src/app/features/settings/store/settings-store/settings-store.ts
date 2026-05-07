import { DOCUMENT } from '@angular/common';
import { Component, effect, inject, Injectable, signal } from '@angular/core';

type PrimaryColor = 'indigo' | 'blue' | 'emerald' | 'rose';

interface PersistedSettings {
  primaryColor: PrimaryColor;
}

interface ThemePreset {
  '--color-primary': string;
  '--color-primary-rgb': string;
  '--color-primary-container': string;
  '--color-primary-fixed': string;
  '--color-primary-fixed-dim': string;
  '--color-on-primary-fixed': string;
  '--color-on-primary-fixed-variant': string;
  '--color-inverse-primary': string;
}

const PRIMARY_THEME_PRESETS: Record<PrimaryColor, ThemePreset> = {
  indigo: {
    '--color-primary': '#4648d4',
    '--color-primary-rgb': '70 72 212',
    '--color-primary-container': '#6063ee',
    '--color-primary-fixed': '#e1e0ff',
    '--color-primary-fixed-dim': '#c0c1ff',
    '--color-on-primary-fixed': '#07006c',
    '--color-on-primary-fixed-variant': '#2f2ebe',
    '--color-inverse-primary': '#c0c1ff',
  },
  blue: {
    '--color-primary': '#0058be',
    '--color-primary-rgb': '0 88 190',
    '--color-primary-container': '#2170e4',
    '--color-primary-fixed': '#d8e2ff',
    '--color-primary-fixed-dim': '#adc6ff',
    '--color-on-primary-fixed': '#001a42',
    '--color-on-primary-fixed-variant': '#004395',
    '--color-inverse-primary': '#adc6ff',
  },
  emerald: {
    '--color-primary': '#006c49',
    '--color-primary-rgb': '0 108 73',
    '--color-primary-container': '#00885d',
    '--color-primary-fixed': '#6ffbbe',
    '--color-primary-fixed-dim': '#4edea3',
    '--color-on-primary-fixed': '#002113',
    '--color-on-primary-fixed-variant': '#005236',
    '--color-inverse-primary': '#4edea3',
  },
  rose: {
    '--color-primary': '#c61b5d',
    '--color-primary-rgb': '198 27 93',
    '--color-primary-container': '#ef4c86',
    '--color-primary-fixed': '#ffd9e5',
    '--color-primary-fixed-dim': '#ffb3cc',
    '--color-on-primary-fixed': '#5e0a2c',
    '--color-on-primary-fixed-variant': '#8f1546',
    '--color-inverse-primary': '#ffb3cc',
  },
};

const STORAGE_KEY = 'app-settings';

@Injectable({ providedIn: 'root' })
@Component({
  selector: 'app-settings-store',
  imports: [],
  templateUrl: './settings-store.html',
  styleUrl: './settings-store.css',
})
export class SettingsStore {
  private readonly document = inject(DOCUMENT);

  primaryColor = signal<PrimaryColor>('indigo');

  constructor() {
    effect(() => {
      const selectedColor = this.primaryColor();

      const rootStyle = this.document.documentElement.style;

      Object.entries(PRIMARY_THEME_PRESETS[selectedColor]).forEach(([property, value]) => {
        rootStyle.setProperty(property, value);
      });

      this.saveToStorage();
    });

    this.loadFromStorage();
  }


  setPrimaryColor(value: PrimaryColor) {
    this.primaryColor.set(value);
  }

  private saveToStorage() {
    const state = {
      primaryColor: this.primaryColor(),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error('Error saving settings to localStorage', error);
    }
  }

  private loadFromStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);

      if (!raw) {
        return;
      }

      const parsed = JSON.parse(raw) as Partial<PersistedSettings>;


      if (
        parsed.primaryColor === 'indigo' ||
        parsed.primaryColor === 'blue' ||
        parsed.primaryColor === 'emerald' ||
        parsed.primaryColor === 'rose'
      ) {
        this.primaryColor.set(parsed.primaryColor);
      }
    } catch (error) {
      console.error('Error parsing settings from storage:', error);
    }
  }
}
