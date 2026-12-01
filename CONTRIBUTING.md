# Guía de contribución — LMS de inglés

Este documento establece las convenciones de trabajo para mantener un flujo de desarrollo organizado y consistente durante la construcción del LMS de inglés.

## 1. Estrategia de ramas

La rama principal del proyecto es `main`. Contiene la versión estable del código.

Para trabajar en nuevas tareas se utilizarán ramas específicas según el tipo de cambio:

| Tipo de rama | Propósito | Ejemplo |
|---|---|---|
| `feature/` | Desarrollar nuevas funcionalidades | `feature/course-catalog` |
| `fix/` | Corregir errores | `fix/login-validation` |
| `docs/` | Actualizar documentación | `docs/update-readme` |

Cada tarea debe desarrollarse en su propia rama, creada a partir de la versión actualizada de `main`.

## 2. Convención de commits

Los mensajes de commit seguirán la convención Conventional Commits.

Formato:

```text
tipo: descripción breve del cambio
```

Se utilizarán los siguientes prefijos:

| Prefijo | Descripción |
|---|---|
| `feat` | Incorporar una nueva funcionalidad. |
| `fix` | Corregir un error. |
| `docs` | Modificar o agregar documentación. |
| `style` | Realizar cambios de formato sin alterar la lógica. |
| `refactor` | Mejorar la estructura del código sin cambiar su comportamiento. |
| `test` | Agregar o modificar pruebas. |
| `chore` | Realizar tareas de mantenimiento o configuración. |

Ejemplos:

```bash
git commit -m "feat: add course catalog"
git commit -m "fix: validate login form"
git commit -m "docs: update README"
```

Los mensajes deben ser breves, claros y describir el cambio realizado.

## 3. Flujo de trabajo

Para desarrollar una tarea se seguirá este procedimiento:

1. Actualizar la rama `main`.
2. Crear una rama de trabajo según el tipo de tarea.
3. Desarrollar los cambios correspondientes.
4. Ejecutar las verificaciones y pruebas necesarias.
5. Revisar los archivos modificados.
6. Crear uno o varios commits siguiendo Conventional Commits.
7. Subir la rama al repositorio remoto.
8. Crear un Pull Request dirigido a `main`.
9. Revisar los cambios antes de integrarlos.
10. Integrar el Pull Request una vez que los cambios hayan sido verificados.

## 4. Revisión de Pull Requests

Antes de integrar cambios en `main`, se debe comprobar que:

- Los cambios corresponden al objetivo de la tarea.
- No se incluyen archivos sensibles, como `.env`.
- No se incluyen dependencias instaladas (`node_modules`).
- El código cumple los criterios de aceptación de la tarea.
- Las pruebas y verificaciones correspondientes se ejecutan correctamente.
- La integración no introduce errores conocidos.

## 5. Principios de trabajo

Durante el desarrollo del LMS se seguirán estos principios:

- Mantener `main` estable.
- Desarrollar una tarea específica por rama.
- Utilizar commits descriptivos.
- Revisar los cambios antes de integrarlos.
- Evitar incluir archivos innecesarios o información sensible.
- Mantener la documentación actualizada.

---

Este flujo busca facilitar el seguimiento de los cambios, la revisión del código y la colaboración durante el desarrollo del proyecto.