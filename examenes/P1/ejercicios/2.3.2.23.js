import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.2. Eje de simetría y vértice",
    titulo: "Función cuadrática: eje de simetría y rectas tangentes",
    tipo: 1,
    puntos: 14,
    traza: "2017MAYMSL01-TZ1-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            </div>
      <p><strong>${i}.</strong> Una función cuadrática $f$ puede escribirse en la forma $f(x) = a(x - p)(x - 3)$. El gráfico de $f$ tiene eje de simetría $x = 2.5$ e intersección con el eje $y$ en $(0, -6)$.</p>
      <div class="inciso">
        <div class="inciso-texto">(a) <strong>Halle</strong> el valor de $p$.</div>
        <div class="inciso-puntos">[3]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(b) <strong>Halle</strong> el valor de $a$.</div>
        <div class="inciso-puntos">[3]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(c) La recta $y = kx - 5$ es tangente a la curva de $f$. <strong>Halle</strong> los valores de $k$.</div>
        <div class="inciso-puntos">[8]</div>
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
