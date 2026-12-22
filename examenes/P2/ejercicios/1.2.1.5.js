import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.1. Sucesiones aritméticas y sumas parciales",
    titulo: "Progresión aritmética: diferencia, primer término y suma",
    tipo: 1,
    puntos: 6,
    traza: "2015MAYMSL02-TZ1-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> En una progresión aritmética, $u_{10} = 8$ y $u_{11} = 6.5$.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) &nbsp; <strong>Escriba</strong> el valor de la diferencia común.</div>
      <div class="inciso-puntos">[1]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b) &nbsp; <strong>Halle</strong> el primer término.</div>
      <div class="inciso-puntos">[3]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(c) &nbsp; <strong>Halle</strong> la suma de los primeros $50$ términos de la progresión.</div>
      <div class="inciso-puntos">[2]</div>
    </div>

    <div class="respuesta-espacio">
      <tlacuache-renglon n="14" color="gray" alto="28"></tlacuache-renglon>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $d = -1.5$</span><span style="font-weight:700; white-space:nowrap;">A1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $u_{10} = u_1 + 9d \\Rightarrow 8 = u_1 + 9(-1.5) \\Rightarrow u_1 = 21.5$</span><span style="font-weight:700; white-space:nowrap;">(M1) (A1) A1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) $S_{50} = \\frac{50}{2}(2(21.5) + 49(-1.5)) = -762.5$ (exacto)</span><span style="font-weight:700; white-space:nowrap;">(A1) A1 [Total: 6]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
