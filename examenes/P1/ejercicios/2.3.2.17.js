import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.2. Eje de simetría y vértice",
    titulo: "Función cuadrática: vértice y parámetro en forma canónica",
    tipo: 1,
    puntos: 5,
    traza: "2014MAYMSL01-TZ1-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sea $f(x) = a(x - h)^2 + k$. El vértice del gráfico de $f$ está en $(2, 3)$ y el gráfico pasa por $(1, 7)$.</p>
      <div class="inciso">
        <div class="inciso-texto">(a) <strong>Escriba</strong> el valor de $h$ y el de $k$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(b) <strong>Halle</strong> el valor de $a$.</div>
        <div class="inciso-puntos">[3]</div>
      </div>
      <div class="respuesta-espacio">
        <tlacuache-renglon n="12" color="#cbd5e1" alto="24"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $h = 2$, $k = 3$</span><span style="font-weight:700; white-space:nowrap;">A1 A1 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) Sustituir $(1, 7)$ en $f(x)$: $7 = a(1 - 2)^2 + 3 \\implies 7 = a + 3 \\implies a = 4$</span><span style="font-weight:700; white-space:nowrap;">(M1) (A1) A1 [3]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
