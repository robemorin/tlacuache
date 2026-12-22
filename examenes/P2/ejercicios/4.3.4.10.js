import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.4. Línea de regresión lineal",
    titulo: "Regresión lineal para consumo de combustible",
    tipo: 1,
    puntos: 5,
    traza: "2014MAYMSL02-TZ2-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La siguiente tabla muestra la cantidad de combustible ($y\\text{ litros}$) que consume un coche para recorrer determinadas distancias ($x\\text{ km}$).</p>

    <table class="tabla-ib">
      <tr>
        <th>Distancia ($x\\text{ km}$)</th>
        <td>40</td>
        <td>75</td>
        <td>120</td>
        <td>150</td>
        <td>195</td>
      </tr>
      <tr>
        <th>Cantidad de combustible ($y\\text{ litros}$)</th>
        <td>3.6</td>
        <td>6.5</td>
        <td>9.9</td>
        <td>13.1</td>
        <td>16.2</td>
      </tr>
    </table>

    <p>Se puede elaborar un modelo para estos datos mediante la recta de regresión cuya ecuación es $y = ax + b$.</p>

    <div class="inciso">
      <div class="inciso-texto">(a)</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(i) <strong>Escriba</strong> el valor de $a$ y el de $b$.</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(ii) <strong>Explique</strong> qué representa la pendiente $a$.</div>
      <div class="inciso-puntos">[3]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b) <strong>Utilice</strong> el modelo para <strong>estimar</strong> la cantidad de combustible que consumiría el coche si se condujera durante $110\\text{ km}$.</div>
      <div class="inciso-puntos">[2]</div>
    </div>

    <div class="respuesta-espacio">
      <tlacuache-renglon n="12" color="gray" alto="28"></tlacuache-renglon>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) (i) $a = 0.0823604\\dots \\implies a = 0.0824$; $b = 0.306186\\dots \\implies b = 0.306$</span><span style="font-weight:700; white-space:nowrap;">A1A1 N2</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(ii) $a$ representa la cantidad (media) de combustible (en litros) que se consume para recorrer $1\\text{ km}$ (litros por kilómetro)</span><span style="font-weight:700; white-space:nowrap;">A1 N1 [3]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) Enfoque válido: $y = 0.0824(110) + 0.306 = 9.36583\\dots$</span><span style="font-weight:700; white-space:nowrap;">(M1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$9.37\\text{ litros}$</span><span style="font-weight:700; white-space:nowrap;">A1 N2 [2]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
