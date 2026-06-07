# Juego de Ajedrez y Gato

Entrega individual para analizar la toma de decisiones mediante reglas, algoritmos y estrategias de juego.

## Archivos

- `index.html`: estructura de la interfaz, titulo del proyecto y pestanas de cada juego.
- `styles.css`: estilos visuales, tableros y estados de seleccion.
- `script.js`: logica de Gato, logica de Ajedrez, reglas, evaluacion e inteligencia artificial.

## Estructura del codigo

El codigo esta escrito con nombres en espanol para que sea mas sencillo explicarlo en el video:

- En Gato se usan funciones como `dibujarGato`, `jugarGato`, `actualizarEstadoGato`, `obtenerGanadorGato`, `mejorMovimientoGato` y `minimaxGato`.
- En Ajedrez se usan funciones como `dibujarAjedrez`, `movimientosLegales`, `movimientosPosibles`, `estaEnJaque`, `evaluarTablero` y `mejorMovimientoAjedrez`.
- Los registros de cada juego muestran que decision tomo el jugador o la inteligencia artificial.

## Funcionamiento

Abre `index.html` en el navegador. La pagina contiene dos programas:

1. **Gato**
   - El jugador usa `X`.
   - La computadora usa `O`.
   - La IA utiliza el algoritmo **Minimax**, que simula todos los resultados posibles para elegir la mejor jugada.
   - El sistema detecta victoria, derrota y empate.

2. **Ajedrez**
   - El jugador mueve piezas blancas.
   - La computadora mueve piezas negras.
   - El sistema genera movimientos por tipo de pieza, descarta los que dejan al rey en jaque y evalua capturas con una funcion de valor material.
   - Incluye jaque, jaque mate, tablas por falta de movimientos y promocion automatica de peon a reina.
   - No incluye enroque ni captura al paso, para mantener el codigo concentrado en la toma de decisiones basica.

## Logica de decision

En Gato, Minimax asigna puntajes:

- `10`: gana la computadora.
- `0`: empate.
- `-10`: gana el jugador.

En Ajedrez, la IA:

- genera todos los movimientos legales de negras;
- simula cada movimiento;
- analiza respuestas posibles del jugador;
- usa una evaluacion material de piezas;
- selecciona la opcion que deja mejor posicion para negras.

## Guion sugerido para el video

1. Presentacion del objetivo: explicar que el proyecto muestra decisiones computacionales con reglas y algoritmos.
2. Mostrar la interfaz: pestanas de Gato y Ajedrez dentro del proyecto "Juego de Ajedrez y Gato".
3. Gato:
   - explicar el tablero de 3x3;
   - mostrar la funcion `jugarGato`;
   - explicar `mejorMovimientoGato` y `minimaxGato`;
   - hacer una partida corta mostrando el registro de decisiones.
4. Ajedrez:
   - explicar que cada pieza tiene reglas de movimiento;
   - mostrar `movimientosPosibles` y `movimientosLegales`;
   - explicar que `estaEnJaque` evita jugadas invalidas;
   - explicar que `evaluarTablero` asigna valor a las piezas;
   - mostrar como `mejorMovimientoAjedrez` elige una respuesta.
5. Cierre: relacionar los juegos con busqueda de opciones, evaluacion y seleccion de la mejor alternativa.
