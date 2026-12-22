import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.4. Modelos exponenciales",
    seccion: "2.4.1. Funciones de crecimiento y decaimiento exponencial",
    titulo: "Gráfica y costo total con modelo exponencial",
    tipo: 1,
    puntos: 6,
    traza: "2015MAYMSL02-TZ1-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sea $G(x) = 95\\text{e}^{(-0.02x)} + 40$, para $20 \\le x \\le 200$.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) &nbsp; En la siguiente cuadrícula, <strong>dibuje aproximadamente</strong> el gráfico de $G$.</div>
      <div class="inciso-puntos">[3]</div>
    </div>

    <div class="figura">
      <tlacuache-ejes width="480" height="320" x-min="0" x-max="220" y-min="0" y-max="160"
          x-step="20" y-step="20" x-label="x" y-label="y" grid="major">
      </tlacuache-ejes>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(b) &nbsp; Robin y Pat están planeando un banquete de bodas. El costo por invitado, $G$ dólares, se modela mediante la función $G(n) = 95\\text{e}^{(-0.02n)} + 40$, para $20 \\le n \\le 200$, donde $n$ es el número de invitados.<br><strong>Calcule</strong> el costo <strong>total</strong> para $45$ invitados.</div>
      <div class="inciso-puntos">[3]</div>
    </div>

    <div class="respuesta-espacio respuesta-pagina-aparte">
      <div class="continuacion-label">(Continuación pregunta 5)</div>
      <tlacuache-renglon n="14" color="gray" alto="28"></tlacuache-renglon>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) Curva exponencial decreciente y cóncava hacia arriba; extremo izquierdo cerca de $(20, 103.7)$; extremo derecho cerca de $(200, 41.7)$; asintótica a $y = 40$ (sin bajar de $y = 40$)</span><span style="font-weight:700; white-space:nowrap;">A1 A1 A1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $G(45) = 78.6241$; costo total $= 45 \\times 78.6241 = 3538.08 \\Rightarrow 3540$ (dólares)</span><span style="font-weight:700; white-space:nowrap;">(M1) (M1) A1 [Total: 6]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
