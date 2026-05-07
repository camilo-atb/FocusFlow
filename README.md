# FocusFlow

FocusFlow es una app de productividad creada como proyecto de aprendizaje para reforzar Angular, el manejo de estados y una arquitectura organizada por features.

## Objetivo

Este proyecto se hizo para practicar:

- Gestión de estado con signals
- Componentes standalone
- Arquitectura por características
- Persistencia local con `localStorage`

## Stack

- Angular 21
- TypeScript
- Tailwind CSS
- localStorage para persistencia de tareas, preferencias y tema

## Arquitectura

La aplicación está separada por dominio:

- `src/app/features/tasks`
- `src/app/features/focus`
- `src/app/features/archive`
- `src/app/features/settings`
- `src/app/layout`
- `src/app/shared`

Esto ayuda a mantener el código ordenado, escalable y fácil de modificar por funcionalidad.

## Persistencia

No usa backend. Todo se guarda en `localStorage`, incluyendo:

- Tareas
- Estado de la interfaz
- Color seleccionado por el usuario

## Desarrollo

```bash
npm install
ng serve
```

## Nota

Este proyecto tiene un enfoque práctico y educativo. La prioridad fue experimentar con Angular moderno y una base de código clara, no construir una app de producción completa.
