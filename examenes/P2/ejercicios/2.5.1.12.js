import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.5. Modelos sinusoidales",
    seccion: "2.5.1. Funciones seno y coseno",
    titulo: "Modelo sinusoidal de mareas y resolución con CPG",
    tipo: 1,
    puntos: 13,
    traza: "2021NOVAASL02-TZ0-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 13]</span>
      </div>

      <p><strong>${i}.</strong> 
        En el puerto de Dungeness, la altura del agua (en metros) se puede modelizar mediante la función $H(t) = a\\operatorname{sen}(b(t - c)) + d$, donde $t$ es el número de horas transcurridas desde la medianoche, y $a, b, c$ y $d$ son constantes, con $a > 0$, $b > 0$ y $c > 0$.
      </p>
      <p>
        En el siguiente gráfico se representa la altura del agua a lo largo de 13 horas, empezando a medianoche.
      </p>

      <div class="figura-box">
        <tlacuache-ejes width="380" height="250" x-min="-1" x-max="14" y-min="-1" y-max="11"
            x-step="5" y-step="5" x-label="t" y-label="H(t)" grid="none">
          <tlacuache-plot fn="2.3*sin((pi/6)*(x - 1.5)) + 4.5" x-min="0" x-max="13" color="black" stroke-width="2"></tlacuache-plot>
        </tlacuache-ejes>
      </div>

      <p>
        La primera marea alta sucede a las 04:30 y la siguiente marea alta sucede 12 horas más tarde. A lo largo del día, la altura del agua va fluctuando entre los $2.2\\,\\text{m}$ y los $6.8\\,\\text{m}$.<br>
        Todas las alturas se dan redondeando a una cifra decimal.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(a)</span><strong>Muestre que</strong> $b = \\dfrac{\\pi}{6}$.
        </div>
        <span class="puntos">[1]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(b)</span><strong>Halle</strong> el valor de $a$.
        </div>
        <span class="puntos">[2]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(c)</span><strong>Halle</strong> el valor de $d$.
        </div>
        <span class="puntos">[2]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(d)</span><strong>Halle</strong> el menor valor posible de $c$.
        </div>
        <span class="puntos">[3]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(e)</span><strong>Halle</strong> cuál será la altura del agua a las 12:00.
        </div>
        <span class="puntos">[2]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(f)</span><strong>Determine</strong> durante cuántas horas, a lo largo de un período de 24 horas, la altura de la marea supera los $5$ metros.
        </div>
        <span class="puntos">[3]</span>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            Consultar markscheme oficial.
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
