import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.5. Modelos sinusoidales",
    seccion: "2.5.2. Amplitud y periodo",
    titulo: "Modelo sinusoidal de mareas: amplitud, periodo y gráfica",
    tipo: 1,
    puntos: 11,
    traza: "2008MAYMSL02-TZ2-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-header">
        <h3>SECCIÓN B</h3>
        <p><strong>${i}.</strong> Conteste <strong>todas</strong> las preguntas en las hojas de respuesta aparte provistas. Comience cada pregunta en una página nueva.</p>
      </div>
      <p>El siguiente gráfico muestra la profundidad del agua, $y$ metros, en un punto $\\text{P}$, durante un día. El tiempo $t$ se mide en horas, desde la medianoche hasta el mediodía.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-ejes width="460" height="290" x-min="0" x-max="12.5" y-min="0" y-max="22"
            x-step="1" y-step="5" x-label="t (tiempo)" y-label="y (profundidad)" grid="major">
          <tlacuache-plot fn="8*cos(pi/6*(x - 1)) + 10" x-min="0" x-max="12" color="black" stroke-width="2"></tlacuache-plot>
        </tlacuache-ejes>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) Utilice el gráfico para <strong>escribir</strong> una estimación del valor de $t$ cuando:
          <div class="subapartado">(i) la profundidad del agua es mínima;</div>
          <div class="subapartado">(ii) la profundidad del agua es máxima;</div>
          <div class="subapartado">(iii) la profundidad del agua aumenta con mayor rapidez.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b) La profundidad del agua se puede modelizar mediante la función $y = A\\cos\\bigl(B(t - 1)\\bigr) + C$.
          <div class="subapartado">(i) <strong>Muestre que</strong> $A = 8$.</div>
          <div class="subapartado">(ii) <strong>Escriba</strong> el valor de $C$.</div>
          <div class="subapartado">(iii) <strong>Halle</strong> el valor de $B$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) Un marinero sabe que no puede navegar pasando por $\\text{P}$ cuando la profundidad del agua es menor que $12\\text{ m}$. <strong>Calcule</strong> los valores de $t$ entre los cuales no puede navegar pasando por $\\text{P}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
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
