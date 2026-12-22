import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.1. Sucesiones aritméticas y sumas parciales",
    titulo: "Progresión aritmética: diferencia, primer término y suma",
    tipo: 1,
    puntos: 7,
    traza: "2014MAYMSL01-TZ1-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> En una progresión aritmética, el tercer término es $10$ y el quinto término es $16$.</p>
      <div class="inciso">
        <div class="inciso-texto">(a) <strong>Halle</strong> la diferencia común.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(b) <strong>Halle</strong> el primer término.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(c) <strong>Halle</strong> la suma de los primeros $20$ términos de la progresión.</div>
        <div class="inciso-puntos">[3]</div>
      </div>
      <div class="respuesta-espacio">
        <tlacuache-renglon n="13" color="#cbd5e1" alto="24"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $d = \\dfrac{16 - 10}{2} = 3$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $10 = u_1 + 2 \\times 3 \\implies u_1 = 4$</span><span style="font-weight:700; white-space:nowrap;">(A1) A1 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) $S_{20} = \\dfrac{20}{2}\\bigl(2 \\times 4 + 19 \\times 3\\bigr) = 10(8 + 57) = 650$</span><span style="font-weight:700; white-space:nowrap;">(A1) (A1) A1 [3]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
