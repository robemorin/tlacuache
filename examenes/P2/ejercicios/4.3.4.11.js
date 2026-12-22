import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.4. Línea de regresión lineal",
    titulo: "Correlación y regresión lineal en notas del IB",
    tipo: 1,
    puntos: 6,
    traza: "2014NOVMSL02-TZ0-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La siguiente tabla muestra la puntuación del Diploma, $x$, y la nota en el ingreso a la universidad, $y$, que han obtenido siete alumnos del Diploma del IB.</p>

    <table class="tabla-ib">
      <tr>
        <th>Puntuación del Diploma ($x$)</th>
        <td>28</td>
        <td>30</td>
        <td>27</td>
        <td>31</td>
        <td>32</td>
        <td>25</td>
        <td>27</td>
      </tr>
      <tr>
        <th>Nota en el ingreso ($y$)</th>
        <td>73.9</td>
        <td>78.1</td>
        <td>70.2</td>
        <td>82.2</td>
        <td>85.5</td>
        <td>62.7</td>
        <td>69.4</td>
      </tr>
    </table>

    <div class="inciso">
      <div class="inciso-texto">(a) <strong>Halle</strong> el coeficiente de correlación.</div>
      <div class="inciso-puntos">[2]</div>
    </div>
    <p>Esta relación se puede modelizar mediante una recta de regresión cuya ecuación es $y = ax + b$.</p>
    <div class="inciso">
      <div class="inciso-texto">(b) <strong>Escriba</strong> el valor de $a$ y el de $b$.</div>
      <div class="inciso-puntos">[2]</div>
    </div>
    <p>Rita obtuvo una puntuación de $26$ en el Diploma del IB.</p>
    <div class="inciso">
      <div class="inciso-texto">(c) <strong>Utilice</strong> la recta de regresión para <strong>estimar</strong> la nota que obtendrá Rita en el ingreso a la universidad.</div>
      <div class="inciso-puntos">[2]</div>
    </div>

    <div class="respuesta-espacio">
      <tlacuache-renglon n="11" color="gray" alto="28"></tlacuache-renglon>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $r = 0.996010\\dots \\implies r = 0.996$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 N2 [2]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $a = 3.15$, $b = -15.4$</span><span style="font-weight:700; white-space:nowrap;">A1A1 N2 [2]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) $y = 3.15037(26) - 15.4393 = 66.4704 \\implies 66.5$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 N2 [2]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
