import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SettingsStore } from '../../store/settings-store/settings-store';

type PrimaryColor = 'indigo' | 'blue' | 'emerald' | 'rose';

interface ThemeOption {
  value: PrimaryColor;
  label: string;
  description: string;
  swatch: string;
}

@Component({
  selector: 'app-settings-page',
  imports: [RouterLink],
  templateUrl: './settings-page.html',
  styleUrl: './settings-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettingsPage {
  settingsStore = inject(SettingsStore);

  readonly themeOptions: ThemeOption[] = [
    { value: 'indigo', label: 'Índigo', description: 'Tonos originales del proyecto', swatch: 'bg-indigo-600' },
    { value: 'blue', label: 'Azul', description: 'Frío y centrado', swatch: 'bg-blue-600' },
    { value: 'emerald', label: 'Esmeralda', description: 'Fresco y calmado', swatch: 'bg-emerald-600' },
    { value: 'rose', label: 'Rosado', description: 'Cálido y expresivo', swatch: 'bg-rose-600' },
  ];

  setTheme(value: PrimaryColor) {
    this.settingsStore.setPrimaryColor(value);
  }

  primaryColorLabel(): string {
    return (
      this.themeOptions.find((t) => t.value === this.settingsStore.primaryColor())?.label ??
      this.settingsStore.primaryColor()
    );
  }
}
