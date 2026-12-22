import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.4. Línea de regresión lineal",
    titulo: "Regresión lineal y correlación entre estatura y peso",
    tipo: 1,
    puntos: 7,
    traza: "2014MAYMSL02-TZ1-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La siguiente tabla muestra los pesos medios ($y\\text{ kg}$) para determinadas estaturas ($x\\text{ cm}$) en una población de hombres.</p>

    <table class="tabla-ib">
      <tr>
        <th>Estaturas ($x\\text{ cm}$)</th>
        <td>165</td>
        <td>170</td>
        <td>175</td>
        <td>180</td>
        <td>185</td>
      </tr>
      <tr>
        <th>Pesos ($y\\text{ kg}$)</th>
        <td>67.8</td>
        <td>70.0</td>
        <td>72.7</td>
        <td>75.5</td>
        <td>77.2</td>
      </tr>
    </table>

    <div class="inciso">
      <div class="inciso-texto">(a) La relación entre las variables se modela mediante la ecuación de regresión $y = ax + b$.</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(i) <strong>Escriba</strong> el valor de $a$ y el de $b$.</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(ii) <strong>A partir de lo anterior, estime</strong> el peso de un hombre cuya estatura es de $172\\text{ cm}$.</div>
      <div class="inciso-puntos">[4]</div>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(b)</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(i) <strong>Escriba</strong> el coeficiente de correlación.</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(ii) <strong>Indique</strong> cuáles <strong>dos</strong> de las siguientes opciones describen la correlación entre las variables.</div>
      <div class="inciso-puntos">[3]</div>
    </div>

    <div class="opciones-grid">
      <div>fuerte</div>
      <div>nula</div>
      <div>positiva</div>
      <div>negativa</div>
      <div>sin correlación</div>
      <div>débil</div>
    </div>

    <div class="respuesta-espacio">
      <tlacuache-renglon n="10" color="gray" alto="28"></tlacuache-renglon>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) (i) $a = 0.486$ (exacto), $b = -12.41$ (exacto) o $-12.4$</span><span style="font-weight:700; white-space:nowrap;">A1 A1 N1 N1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(ii) Sustitución correcta: $0.486(172) - 12.41 = 71.182$</span><span style="font-weight:700; white-space:nowrap;">(A1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$71.2\\text{ kg}$</span><span style="font-weight:700; white-space:nowrap;">A1 N2 [4]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) (i) $r = 0.997276\\dots \\implies r = 0.997$</span><span style="font-weight:700; white-space:nowrap;">A1 N1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(ii) fuerte, positiva (ambas deben ser correctas)</span><span style="font-weight:700; white-space:nowrap;">A2 N2 [3]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
