# Juego de la Vida

Proyecto para crear una versión del Juego de la Vida, un autómata celular ideado por el matemático John Conway.

## Reglas del juego

El juego se desarrolla sobre una cuadrícula de células. Cada célula puede estar viva o muerta y, en cada generación, su estado se determina contando sus ocho vecinas (las células que la rodean, incluidas las diagonales).

Todas las células cambian de estado al mismo tiempo, siguiendo estas reglas:

1. Una célula viva con menos de dos vecinas vivas muere por soledad.
2. Una célula viva con dos o tres vecinas vivas sobrevive a la siguiente generación.
3. Una célula viva con más de tres vecinas vivas muere por sobrepoblación.
4. Una célula muerta con exactamente tres vecinas vivas cobra vida por reproducción.

El proceso se repite generación tras generación. Aunque las reglas son sencillas, las configuraciones iniciales pueden producir patrones que desaparecen, permanecen estables o cambian con el tiempo.
