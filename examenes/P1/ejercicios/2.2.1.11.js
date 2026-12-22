import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.2. Modelos lineales",
    seccion: "2.2.1. Ecuaciones de la recta",
    titulo: "Función lineal de conversión Celsius a Fahrenheit",
    tipo: 1,
    puntos: 6,
    traza: "2015NOVStudiesSL01-TZ0-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La temperatura se puede pasar de grados Celsius ($C$) a grados Fahrenheit ($F$) utilizando la ecuación</p>
      $$F = \\frac{9}{5}C + 32.$$
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Calcule</strong> cuánto son $100^\\circ\\text{C}$ en grados Fahrenheit.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Utilizando los siguientes ejes de coordenadas, <strong>dibuje con precisión</strong> el gráfico de $F = \\dfrac{9}{5}C + 32$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="diagrama-centro">
        <tlacuache-ejes width="460" height="380" x-min="-50" x-max="25" y-min="-45" y-max="45" x-step="10" y-step="10" x-label="C" y-label="F" grid="major"></tlacuache-ejes>
      </div>
      <div class="respuesta-box respuesta-pagina-aparte">
        <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
          <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el valor de $14^\\circ\\text{F}$ en grados Celsius.</div>
          <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
        </div>
        <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
          <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> el valor de $x$, tal que $x^\\circ\\text{C}$ sea la misma temperatura que $x^\\circ\\text{F}$.</div>
          <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
        </div>
        <div class="respuesta-label" style="margin-top: 10px;">Operaciones y respuestas:</div>
        <tlacuache-renglon n="12" color="gray" alto="28"></tlacuache-renglon>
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
