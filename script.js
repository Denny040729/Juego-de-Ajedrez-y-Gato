const pestanas = document.querySelectorAll(".pestana");
const vistas = document.querySelectorAll(".vista");

pestanas.forEach((pestana) => {
  pestana.addEventListener("click", () => {
    pestanas.forEach((elemento) => elemento.classList.remove("activa"));
    vistas.forEach((vista) => vista.classList.remove("activa"));
    pestana.classList.add("activa");
    document.getElementById(pestana.dataset.vista).classList.add("activa");
  });
});

// ----------------------------- GATO -----------------------------
const tableroGatoElemento = document.getElementById("tablero-gato");
const estadoGato = document.getElementById("estado-gato");
const registroGato = document.getElementById("registro-gato");
let tableroGato = Array(9).fill("");
let gatoTerminado = false;

const lineasGanadorasGato = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function dibujarGato() {
  tableroGatoElemento.innerHTML = "";
  const ganador = obtenerGanadorGato(tableroGato);
  tableroGato.forEach((valor, indice) => {
    const casilla = document.createElement("button");
    casilla.className = `casilla-gato ${valor.toLowerCase()}`;
    casilla.textContent = valor;
    casilla.setAttribute("aria-label", `Casilla ${indice + 1}`);
    if (ganador?.linea.includes(indice)) casilla.classList.add("ganadora");
    casilla.addEventListener("click", () => jugarGato(indice));
    tableroGatoElemento.appendChild(casilla);
  });
}

function jugarGato(indice) {
  if (tableroGato[indice] || gatoTerminado) return;
  tableroGato[indice] = "X";
  agregarRegistro(registroGato, `Jugador coloca X en la casilla ${indice + 1}.`);
  actualizarEstadoGato();
  if (!gatoTerminado) {
    setTimeout(() => {
      const decision = mejorMovimientoGato(tableroGato);
      tableroGato[decision.indice] = "O";
      agregarRegistro(registroGato, `IA elige ${decision.indice + 1}: ${decision.motivo}.`);
      actualizarEstadoGato();
    }, 250);
  }
}

function actualizarEstadoGato() {
  const ganador = obtenerGanadorGato(tableroGato);
  if (ganador) {
    gatoTerminado = true;
    estadoGato.textContent = ganador.jugador === "X" ? "Ganaste con X." : "La IA gana con O.";
  } else if (tableroGato.every(Boolean)) {
    gatoTerminado = true;
    estadoGato.textContent = "Empate: no quedan movimientos.";
  } else {
    estadoGato.textContent = "Tu turno: X";
  }
  dibujarGato();
}

function obtenerGanadorGato(tablero) {
  for (const linea of lineasGanadorasGato) {
    const [a, b, c] = linea;
    if (tablero[a] && tablero[a] === tablero[b] && tablero[a] === tablero[c]) {
      return { jugador: tablero[a], linea };
    }
  }
  return null;
}

function mejorMovimientoGato(tablero) {
  let mejor = { puntaje: -Infinity, indice: -1 };
  tablero.forEach((valor, indice) => {
    if (!valor) {
      tablero[indice] = "O";
      const puntaje = minimaxGato(tablero, false);
      tablero[indice] = "";
      if (puntaje > mejor.puntaje) mejor = { puntaje, indice };
    }
  });
  const motivo = mejor.puntaje === 10 ? "busca una victoria forzada" : mejor.puntaje === 0 ? "asegura el empate" : "reduce la ventaja del jugador";
  return { ...mejor, motivo };
}

function minimaxGato(tablero, turnoMaximizador) {
  const ganador = obtenerGanadorGato(tablero);
  if (ganador?.jugador === "O") return 10;
  if (ganador?.jugador === "X") return -10;
  if (tablero.every(Boolean)) return 0;

  let mejor = turnoMaximizador ? -Infinity : Infinity;
  tablero.forEach((valor, indice) => {
    if (!valor) {
      tablero[indice] = turnoMaximizador ? "O" : "X";
      const puntaje = minimaxGato(tablero, !turnoMaximizador);
      tablero[indice] = "";
      mejor = turnoMaximizador ? Math.max(mejor, puntaje) : Math.min(mejor, puntaje);
    }
  });
  return mejor;
}

document.getElementById("reiniciar-gato").addEventListener("click", reiniciarGato);

function reiniciarGato() {
  tableroGato = Array(9).fill("");
  gatoTerminado = false;
  registroGato.innerHTML = "";
  estadoGato.textContent = "Tu turno: X";
  dibujarGato();
}

// ---------------------------- AJEDREZ ---------------------------
const tableroAjedrezElemento = document.getElementById("tablero-ajedrez");
const estadoAjedrez = document.getElementById("estado-ajedrez");
const registroAjedrez = document.getElementById("registro-ajedrez");
const puntajeBlancas = document.getElementById("puntaje-blancas");
const puntajeNegras = document.getElementById("puntaje-negras");
const ventajaAjedrez = document.getElementById("ventaja-ajedrez");
const simbolosPiezas = {
  wK: "\u2654",
  wQ: "\u2655",
  wR: "\u2656",
  wB: "\u2657",
  wN: "\u2658",
  wP: "\u2659",
  bK: "\u265A",
  bQ: "\u265B",
  bR: "\u265C",
  bB: "\u265D",
  bN: "\u265E",
  bP: "\u265F",
};
const valoresPiezas = { P: 100, N: 320, B: 330, R: 500, Q: 900, K: 20000 };
let tableroAjedrez;
let piezaSeleccionada = null;
let destinosLegales = [];
let turnoAjedrez = "w";
let ajedrezTerminado = false;

function crearTableroInicialAjedrez() {
  return [
    ["bR", "bN", "bB", "bQ", "bK", "bB", "bN", "bR"],
    ["bP", "bP", "bP", "bP", "bP", "bP", "bP", "bP"],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    ["wP", "wP", "wP", "wP", "wP", "wP", "wP", "wP"],
    ["wR", "wN", "wB", "wQ", "wK", "wB", "wN", "wR"],
  ];
}

function dibujarAjedrez() {
  tableroAjedrezElemento.innerHTML = "";
  actualizarMarcadorAjedrez();
  for (let fila = 0; fila < 8; fila++) {
    for (let columna = 0; columna < 8; columna++) {
      const casilla = document.createElement("button");
      casilla.className = `casilla-ajedrez ${(fila + columna) % 2 ? "oscura" : "clara"}`;
      if (piezaSeleccionada?.fila === fila && piezaSeleccionada?.columna === columna) casilla.classList.add("seleccionada");
      if (destinosLegales.some((movimiento) => movimiento.hacia.fila === fila && movimiento.hacia.columna === columna)) casilla.classList.add("legal");
      casilla.textContent = simbolosPiezas[tableroAjedrez[fila][columna]] || "";
      casilla.setAttribute("aria-label", nombreCasilla(fila, columna));
      casilla.addEventListener("click", () => manejarClicAjedrez(fila, columna));
      tableroAjedrezElemento.appendChild(casilla);
    }
  }
}

function manejarClicAjedrez(fila, columna) {
  if (ajedrezTerminado || turnoAjedrez !== "w") return;
  const pieza = tableroAjedrez[fila][columna];
  const movimientoElegido = destinosLegales.find((movimiento) => movimiento.hacia.fila === fila && movimiento.hacia.columna === columna);
  if (movimientoElegido) {
    moverPieza(movimientoElegido);
    piezaSeleccionada = null;
    destinosLegales = [];
    terminarTurnoJugadorAjedrez(movimientoElegido);
    return;
  }
  if (pieza?.startsWith("w")) {
    piezaSeleccionada = { fila, columna };
    destinosLegales = movimientosLegales(tableroAjedrez, "w").filter((movimiento) => movimiento.desde.fila === fila && movimiento.desde.columna === columna);
    estadoAjedrez.textContent = `${nombrePieza(pieza)} en ${nombreCasilla(fila, columna)}: ${destinosLegales.length} movimientos legales.`;
  } else {
    piezaSeleccionada = null;
    destinosLegales = [];
    estadoAjedrez.textContent = "Selecciona una pieza blanca.";
  }
  dibujarAjedrez();
}

function terminarTurnoJugadorAjedrez(movimiento) {
  agregarRegistro(registroAjedrez, `Blancas: ${formatearMovimiento(movimiento)}.`);
  turnoAjedrez = "b";
  dibujarAjedrez();
  if (verificarFinPartida("b")) return;
  setTimeout(() => {
    const respuesta = mejorMovimientoAjedrez(tableroAjedrez, "b");
    if (!respuesta) return;
    moverPieza(respuesta.movimiento);
    agregarRegistro(registroAjedrez, `Negras: ${formatearMovimiento(respuesta.movimiento)}. Evalua ${respuesta.analizados} opciones y elige puntaje ${respuesta.puntaje}.`);
    turnoAjedrez = "w";
    estadoAjedrez.textContent = estaEnJaque(tableroAjedrez, "w") ? "Tu rey esta en jaque." : "Turno de blancas.";
    verificarFinPartida("w");
    dibujarAjedrez();
  }, 350);
}

function verificarFinPartida(color) {
  const movimientos = movimientosLegales(tableroAjedrez, color);
  if (movimientos.length > 0) return false;
  ajedrezTerminado = true;
  const lado = color === "w" ? "blancas" : "negras";
  estadoAjedrez.textContent = estaEnJaque(tableroAjedrez, color) ? `Jaque mate contra ${lado}.` : `Tablas: ${lado} sin movimientos legales.`;
  dibujarAjedrez();
  return true;
}

function mejorMovimientoAjedrez(tablero, color) {
  const movimientos = movimientosLegales(tablero, color);
  if (!movimientos.length) return null;
  let mejor = { movimiento: movimientos[0], puntaje: Infinity };
  for (const movimiento of movimientos) {
    const tableroSimulado = clonarTablero(tablero);
    aplicarMovimiento(tableroSimulado, movimiento);
    const respuestas = movimientosLegales(tableroSimulado, colorContrario(color));
    let peorRespuesta = evaluarTablero(tableroSimulado);
    for (const respuesta of respuestas) {
      const tableroRespuesta = clonarTablero(tableroSimulado);
      aplicarMovimiento(tableroRespuesta, respuesta);
      const puntaje = evaluarTablero(tableroRespuesta);
      if (color === "b") peorRespuesta = Math.min(peorRespuesta, puntaje);
      else peorRespuesta = Math.max(peorRespuesta, puntaje);
    }
    const esMejor = color === "b" ? peorRespuesta < mejor.puntaje : peorRespuesta > mejor.puntaje;
    if (esMejor) mejor = { movimiento, puntaje: peorRespuesta };
  }
  return { ...mejor, analizados: movimientos.length };
}

function evaluarTablero(tablero) {
  let puntaje = 0;
  for (const fila of tablero) {
    for (const pieza of fila) {
      if (pieza) puntaje += (pieza[0] === "w" ? 1 : -1) * valoresPiezas[pieza[1]];
    }
  }
  return puntaje;
}

function obtenerPuntajesAjedrez(tablero) {
  const puntajes = { blancas: 0, negras: 0 };
  for (const fila of tablero) {
    for (const pieza of fila) {
      if (!pieza || pieza[1] === "K") continue;
      if (pieza[0] === "w") puntajes.blancas += valoresPiezas[pieza[1]];
      else puntajes.negras += valoresPiezas[pieza[1]];
    }
  }
  return puntajes;
}

function actualizarMarcadorAjedrez() {
  const puntajes = obtenerPuntajesAjedrez(tableroAjedrez);
  const diferencia = puntajes.blancas - puntajes.negras;
  puntajeBlancas.textContent = puntajes.blancas;
  puntajeNegras.textContent = puntajes.negras;
  if (diferencia > 0) ventajaAjedrez.textContent = `Blancas +${diferencia}`;
  else if (diferencia < 0) ventajaAjedrez.textContent = `Negras +${Math.abs(diferencia)}`;
  else ventajaAjedrez.textContent = "Empate";
}

function movimientosLegales(tablero, color) {
  const movimientos = [];
  for (let fila = 0; fila < 8; fila++) {
    for (let columna = 0; columna < 8; columna++) {
      const pieza = tablero[fila][columna];
      if (pieza?.startsWith(color)) {
        for (const movimiento of movimientosPosibles(tablero, fila, columna)) {
          if (movimiento.capturada?.[1] === "K") continue;
          const tableroSimulado = clonarTablero(tablero);
          aplicarMovimiento(tableroSimulado, movimiento);
          if (!estaEnJaque(tableroSimulado, color)) movimientos.push(movimiento);
        }
      }
    }
  }
  return movimientos;
}

function movimientosPosibles(tablero, fila, columna) {
  const pieza = tablero[fila][columna];
  const color = pieza[0];
  const tipo = pieza[1];
  const movimientos = [];
  const agregar = (filaDestino, columnaDestino) => {
    if (!estaDentro(filaDestino, columnaDestino)) return false;
    const objetivo = tablero[filaDestino][columnaDestino];
    if (objetivo?.startsWith(color)) return false;
    movimientos.push({ desde: { fila, columna }, hacia: { fila: filaDestino, columna: columnaDestino }, pieza, capturada: objetivo });
    return !objetivo;
  };

  if (tipo === "P") {
    const direccion = color === "w" ? -1 : 1;
    const filaInicial = color === "w" ? 6 : 1;
    if (estaDentro(fila + direccion, columna) && !tablero[fila + direccion][columna]) {
      agregar(fila + direccion, columna);
      if (fila === filaInicial && !tablero[fila + direccion * 2][columna]) agregar(fila + direccion * 2, columna);
    }
    for (const cambioColumna of [-1, 1]) {
      const objetivo = tablero[fila + direccion]?.[columna + cambioColumna];
      if (objetivo && !objetivo.startsWith(color)) agregar(fila + direccion, columna + cambioColumna);
    }
  }

  if (tipo === "N") {
    [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]].forEach(([cambioFila, cambioColumna]) => agregar(fila + cambioFila, columna + cambioColumna));
  }

  if (tipo === "B" || tipo === "R" || tipo === "Q") {
    const direcciones = [];
    if (tipo === "B" || tipo === "Q") direcciones.push([-1, -1], [-1, 1], [1, -1], [1, 1]);
    if (tipo === "R" || tipo === "Q") direcciones.push([-1, 0], [1, 0], [0, -1], [0, 1]);
    for (const [cambioFila, cambioColumna] of direcciones) {
      let siguienteFila = fila + cambioFila;
      let siguienteColumna = columna + cambioColumna;
      while (estaDentro(siguienteFila, siguienteColumna) && agregar(siguienteFila, siguienteColumna)) {
        siguienteFila += cambioFila;
        siguienteColumna += cambioColumna;
      }
    }
  }

  if (tipo === "K") {
    for (let cambioFila = -1; cambioFila <= 1; cambioFila++) {
      for (let cambioColumna = -1; cambioColumna <= 1; cambioColumna++) {
        if (cambioFila || cambioColumna) agregar(fila + cambioFila, columna + cambioColumna);
      }
    }
  }
  return movimientos;
}

function estaEnJaque(tablero, color) {
  const rey = encontrarRey(tablero, color);
  if (!rey) return true;
  const enemigo = colorContrario(color);
  for (let fila = 0; fila < 8; fila++) {
    for (let columna = 0; columna < 8; columna++) {
      if (tablero[fila][columna]?.startsWith(enemigo)) {
        if (atacaCasilla(tablero, fila, columna, rey.fila, rey.columna)) return true;
      }
    }
  }
  return false;
}

function atacaCasilla(tablero, fila, columna, filaObjetivo, columnaObjetivo) {
  const pieza = tablero[fila][columna];
  const color = pieza[0];
  const tipo = pieza[1];
  if (tipo === "P") {
    const direccion = color === "w" ? -1 : 1;
    return filaObjetivo === fila + direccion && Math.abs(columnaObjetivo - columna) === 1;
  }
  return movimientosPosibles(tablero, fila, columna).some((movimiento) => movimiento.hacia.fila === filaObjetivo && movimiento.hacia.columna === columnaObjetivo);
}

function moverPieza(movimiento) {
  aplicarMovimiento(tableroAjedrez, movimiento);
}

function aplicarMovimiento(tablero, movimiento) {
  const pieza = tablero[movimiento.desde.fila][movimiento.desde.columna];
  tablero[movimiento.desde.fila][movimiento.desde.columna] = null;
  tablero[movimiento.hacia.fila][movimiento.hacia.columna] = coronarSiEsNecesario(pieza, movimiento.hacia.fila);
}

function coronarSiEsNecesario(pieza, fila) {
  if (pieza?.[1] === "P" && (fila === 0 || fila === 7)) return `${pieza[0]}Q`;
  return pieza;
}

function clonarTablero(tablero) {
  return tablero.map((fila) => [...fila]);
}

function encontrarRey(tablero, color) {
  for (let fila = 0; fila < 8; fila++) {
    for (let columna = 0; columna < 8; columna++) {
      if (tablero[fila][columna] === `${color}K`) return { fila, columna };
    }
  }
  return null;
}

function estaDentro(fila, columna) {
  return fila >= 0 && fila < 8 && columna >= 0 && columna < 8;
}

function colorContrario(color) {
  return color === "w" ? "b" : "w";
}

function nombreCasilla(fila, columna) {
  return `${"abcdefgh"[columna]}${8 - fila}`;
}

function nombrePieza(pieza) {
  const nombres = { K: "Rey", Q: "Reina", R: "Torre", B: "Alfil", N: "Caballo", P: "Peon" };
  return nombres[pieza[1]];
}

function formatearMovimiento(movimiento) {
  const captura = movimiento.capturada ? ` captura ${nombrePieza(movimiento.capturada)}` : "";
  return `${nombrePieza(movimiento.pieza)} ${nombreCasilla(movimiento.desde.fila, movimiento.desde.columna)}-${nombreCasilla(movimiento.hacia.fila, movimiento.hacia.columna)}${captura}`;
}

document.getElementById("reiniciar-ajedrez").addEventListener("click", reiniciarAjedrez);

function reiniciarAjedrez() {
  tableroAjedrez = crearTableroInicialAjedrez();
  piezaSeleccionada = null;
  destinosLegales = [];
  turnoAjedrez = "w";
  ajedrezTerminado = false;
  registroAjedrez.innerHTML = "";
  estadoAjedrez.textContent = "Selecciona una pieza blanca.";
  dibujarAjedrez();
}

function agregarRegistro(lista, texto) {
  const elemento = document.createElement("li");
  elemento.textContent = texto;
  lista.prepend(elemento);
}

reiniciarGato();
reiniciarAjedrez();
