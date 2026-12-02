# Instrucciones del repositorio

## Contexto del proyecto

Este proyecto implementa una versión web del Juego de la Vida de John Conway, un autómata celular que evoluciona generación tras generación sobre una cuadrícula. Cada célula está viva o muerta y su siguiente estado depende de sus ocho vecinas, incluidas las diagonales.

Aplica las reglas simultáneamente a todas las células:

1. Una célula viva con menos de dos vecinas vivas muere por soledad.
2. Una célula viva con dos o tres vecinas vivas sobrevive.
3. Una célula viva con más de tres vecinas vivas muere por sobrepoblación.
4. Una célula muerta con exactamente tres vecinas vivas cobra vida.

## Dirección tecnológica

- Usa TypeScript, Vite y HTML Canvas para la aplicación web.
- Mantén la simulación como lógica TypeScript independiente del DOM y del renderizado. Para calcular una generación, lee el estado completo de la generación anterior antes de producir el nuevo estado.
- Usa Canvas para representar la cuadrícula; mantén las reglas del autómata fuera de la capa de dibujo.
- El README no define si los bordes de la cuadrícula se conectan entre sí ni especifica controles o funcionalidades de interfaz. No des por sentadas esas decisiones: sigue los requisitos explícitos de cada tarea.
- Conserva las dependencias y convenciones que ya existan. Añade herramientas o funcionalidades solo cuando los requisitos lo justifiquen.

## Commits

Usa Conventional Commits para los mensajes de commit, con este formato (el alcance es opcional):

```text
<tipo>(<alcance>): <descripción>
```

Sin alcance, omite los paréntesis: `<tipo>: <descripción>`.

Elige un tipo que describa el cambio, por ejemplo `feat`, `fix`, `docs`, `test`, `refactor`, `build`, `ci` o `chore`. Ejemplos:

- `feat: add generation controls`
- `fix(simulation): count diagonal neighbors`
- `docs: clarify the game rules`

Indica los cambios incompatibles con `!` después del tipo o alcance y documenta su impacto con un pie `BREAKING CHANGE:`.
