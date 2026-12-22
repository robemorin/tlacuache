import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.4. Línea de regresión lineal",
    titulo: "Correlación y regresión lineal en horas de televisión",
    tipo: 1,
    puntos: 7,
    traza: "2015MAYMSL02-TZ1-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La siguiente tabla muestra el número promedio de horas al día que pasan viendo televisión siete madres y el hijo menor de cada una.</p>
    <table class="tabla-ib">
      <tr>
        <th>Horas al día que una madre ve televisión ($x$)</th>
        <td>2.5</td><td>3.0</td><td>3.2</td><td>3.3</td><td>4.0</td><td>4.5</td><td>5.8</td>
      </tr>
      <tr>
        <th>Horas al día que su hijo ve televisión ($y$)</th>
        <td>1.8</td><td>2.2</td><td>2.6</td><td>2.5</td><td>3.0</td><td>3.2</td><td>3.5</td>
      </tr>
    </table>
    <p>La relación puede modelarse mediante la recta de regresión de ecuación $y = ax + b$.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) &nbsp; (i) &nbsp; <strong>Halle</strong> el coeficiente de correlación.</div>
      <div class="inciso-puntos"></div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(ii) &nbsp; <strong>Escriba</strong> el valor de $a$ y el de $b$.</div>
      <div class="inciso-puntos">[4]</div>
    </div>

    <p>Elizabeth ve televisión un promedio de $3.7$ horas al día.</p>
    <div class="inciso">
      <div class="inciso-texto">(b) &nbsp; <strong>Utilice</strong> su recta de regresión para predecir el número promedio de horas de televisión que ve al día el hijo menor de Elizabeth. <strong>Dé</strong> su respuesta aproximada a una cifra decimal.</div>
      <div class="inciso-puntos">[3]</div>
    </div>

    <div class="respuesta-espacio">
      <tlacuache-renglon n="12" color="gray" alto="28"></tlacuache-renglon>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a)(i) Evidencia de método válido (ej. 1 valor correcto para $r$, $a$ o $b$); $r = 0.946591 \\Rightarrow r = 0.947$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a)(ii) $a = 0.500957 \\Rightarrow a = 0.501$, $b = 0.803544 \\Rightarrow b = 0.804$</span><span style="font-weight:700; white-space:nowrap;">A1 A1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) Sustituir $x = 3.7$ en su ecuación: $0.501(3.7) + 0.804 = 2.65708$</span><span style="font-weight:700; white-space:nowrap;">(M1) (A1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$y = 2.7$ (horas) (debe estar aproximado a 1 cifra decimal; aceptar 2 horas 39.4 minutos)</span><span style="font-weight:700; white-space:nowrap;">A1 [Total: 7]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
