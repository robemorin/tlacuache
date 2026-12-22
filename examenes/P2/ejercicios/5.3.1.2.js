import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.3. Optimización",
    seccion: "5.3.1. Puntos máximos y mínimos locales",
    titulo: "Derivada, puntos estacionarios y análisis de curva cúbica",
    tipo: 1,
    puntos: 15,
    traza: "2018MAYStudiesSL02-TZ0-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Considere la curva $y = 2x^3 - 9x^2 + 12x + 2$, para $-1 < x < 3$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Dibuje aproximadamente</strong> la curva para $-1 < x < 3$, $-2 < y < 12$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b) Un profesor les pide a sus alumnos que realicen algunas observaciones sobre la curva.
          <p style="margin: 6px 0;">Tres alumnos respondieron lo siguiente.<br>
          <strong>Nadia</strong> dijo <em>“El punto de corte de la curva con el eje $x$ está comprendido entre $-1$ y cero”.</em><br>
          <strong>Rick</strong> dijo <em>“La curva es decreciente para $x < 1$”.</em><br>
          <strong>Paula</strong> dijo <em>“La pendiente de la curva es menor que cero entre $x = 1$ y $x = 2$”.</em></p>
          <p style="margin: 6px 0 0 0;"><strong>Indique</strong> el nombre del alumno que ha realizado una observación <strong>incorrecta</strong>.</p>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el valor de $y$ para $x = 1$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> $\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Muestre que</strong> los puntos estacionarios de la curva están en $x = 1$ y $x = 2$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) Sabiendo que $2x^3 - 9x^2 + 12x + 2 = k$ tiene <strong>tres</strong> soluciones, <strong>halle</strong> los posibles valores de $k$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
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
