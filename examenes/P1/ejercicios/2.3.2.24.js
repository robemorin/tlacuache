import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.2. Eje de simetría y vértice",
    titulo: "Eje de simetría y coeficientes de parábola",
    tipo: 1,
    puntos: 7,
    traza: "2018MAYMSL01-TZ1-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sea $f(x) = ax^2 - 4x - c$. Una recta horizontal $L$ corta al gráfico de $f$ en $x = -1$ y en $x = 3$.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">
        (a)
        <div class="subapartado">(i) La ecuación del eje de simetría es $x = p$. <strong>Halle</strong> $p$.</div>
        <div class="subapartado">(ii) <strong>A partir de lo anterior, muestre que</strong> $a = 2$.</div>
      </div>
      <div class="apartado-pts">[4]</div>
    </div>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(b) La ecuación de $L$ es $y = 5$. <strong>Halle</strong> el valor de $c$.</div>
      <div class="apartado-pts">[3]</div>
    </div>

    <div class="respuesta-box">
      <tlacuache-renglon n="14" color="gray" alto="26"></tlacuache-renglon>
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
