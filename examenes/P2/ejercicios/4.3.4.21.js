import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.4. Línea de regresión lineal",
    titulo: "Regresión lineal entre llamadas telefónicas y mensajes",
    tipo: 1,
    puntos: 6,
    traza: "2019NOVMSL02-TZ0-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 6]</div>
      </div>

      <p><strong>${i}.</strong> La siguiente tabla muestra el número de mensajes, $M$, que seis adolescentes elegidos al azar enviaron durante el mes de octubre. La tabla también muestra el tiempo, $T$, que hablaron por teléfono a lo largo de ese mismo mes.</p>

      <table class="datos">
        <tr>
          <th>Tiempo que hablaron por teléfono ($T$ minutos)</th>
          <td>50</td>
          <td>55</td>
          <td>105</td>
          <td>128</td>
          <td>155</td>
          <td>200</td>
        </tr>
        <tr>
          <th>Número de mensajes ($M$)</th>
          <td>358</td>
          <td>340</td>
          <td>740</td>
          <td>731</td>
          <td>800</td>
          <td>992</td>
        </tr>
      </table>

      <p>La relación entre estas variables se puede modelizar mediante la ecuación de regresión $M = aT + b$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(a)</span><strong>Escriba</strong> el valor de $a$ y el de $b$.</div>
        <div class="puntos">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(b)</span><strong>Utilice</strong> su ecuación de regresión para predecir el número de mensajes enviados por un adolescente que habló por teléfono $154$ minutos en octubre.</div>
        <div class="puntos">[3]</div>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="11" color="gray" alto="28"></tlacuache-renglon>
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
