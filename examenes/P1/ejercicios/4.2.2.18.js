import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.2. Histogramas y diagramas de caja y bigotes",
    titulo: "Tabla de frecuencias desde histograma y estimación de media",
    tipo: 1,
    puntos: 6,
    traza: "2007NOVMSL01-TZ0-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El siguiente histograma representa las edades de $270$ personas en un pueblo.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-ejes width="400" height="260" x-min="0" x-max="100" y-min="0" y-max="110" x-step="20" y-step="20" x-label="Edad en años" y-label="Frecuencia" grid="major">
          <tlacuache-histograma inicio="0" paso="20" frecuencias="40, 70, 100, 50, 10" fill="none" stroke="black" lineWidth="1.8"></tlacuache-histograma>
        </tlacuache-ejes>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Use</strong> el histograma para completar la siguiente tabla.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <table class="ib-table">
        <thead>
          <tr>
            <th>Intervalo de edad</th>
            <th>Frecuencia</th>
            <th>Marca de clase</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>$0 \\le \\text{edad} < 20$</td><td>$40$</td><td>$10$</td></tr>
          <tr><td>$20 \\le \\text{edad} < 40$</td><td>&nbsp;</td><td>&nbsp;</td></tr>
          <tr><td>$40 \\le \\text{edad} < 60$</td><td>&nbsp;</td><td>&nbsp;</td></tr>
          <tr><td>$60 \\le \\text{edad} < 80$</td><td>&nbsp;</td><td>&nbsp;</td></tr>
          <tr><td>$80 \\le \\text{edad} \\le 100$</td><td>&nbsp;</td><td>&nbsp;</td></tr>
        </tbody>
      </table>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>A partir de lo anterior</strong>, <strong>calcule</strong> una estimación de la edad media.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="6" color="gray" alto="26"></tlacuache-renglon>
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
