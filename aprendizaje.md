## ¿Qué es un feature realmente?
Un feature NO es una página.
👉 Es una funcionalidad del negocio.

### Ejemplos claros
| Feature    | Qué incluye                   |
| ---------- | ----------------------------- |
| `tasks`    | crear, listar, filtrar tareas |
| `auth`     | login, registro, sesión       |
| `projects` | gestión de proyectos          |



## Entonces… ¿qué es una “página”?
En Angular, una página suele ser:
👉 un container + una ruta

### Ejemplo

``` Typescript
/features/tasks/containers
  task-page/
```
💥 O sea:

- Feature → dominio (tasks)
- Page → entrada visual (task-page)

## ¿Qué son los componentes entonces?
Aquí está el punto clave:

👉 Componentes NO son páginas

🔹 Son piezas de UI

Ejemplos:
- botón
- tarjeta de tarea
- lista de tareas
- filtros

## ¿Qué es un container?
Este es el concepto que más cuesta, pero es CLAVE.

🔹 Container = página inteligente

Se encarga de:
- hablar con el store
- manejar lógica
- pasar datos a componentes

🔹 Component = tonto (UI)
- recibe datos
- muestra cosas
- emite eventos

## ¿Qué es el store? (esto te confundió)
El store es el cerebro del feature 🧠

🔹 Es donde vive el estado

Ejemplo:

- lista de tareas
- filtros activos
- tarea seleccionada

### Con signals sería así:
``` Typescript
tasks = signal<Task[]>([]);

addTask(task: Task) { ... }

filteredTasks = computed(() => { ... });
```

Es como:

backend → base de datos + lógica
frontend → store + signals

## Flujo real

``` Typescript
[Usuario]
   ↓
[Component UI]
   ↓ (evento)
[Container]
   ↓
[Store (signals)]
   ↓
[UI se actualiza]
```

## Vas a tener que hacer un pequeño cambio de chip, pero ya lo estás viendo:
❗ En frontend no mandan los “casos de uso”… manda el estado + la UI

Y eso que dijiste es CLAVE:

“no es lógica de negocio, son estados”

💥 Exactamente. Ahí empieza todo.

🔹 Backend piensa:
- reglas de negocio
- validaciones
- procesos
🔹 Frontend piensa:
- qué mostrar
- cuándo mostrarlo
- cómo cambia el estado
