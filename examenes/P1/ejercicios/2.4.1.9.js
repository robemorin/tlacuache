import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.4. Modelos exponenciales",
    seccion: "2.4.1. Funciones de crecimiento y decaimiento exponencial",
    titulo: "Modelo exponencial de carga de batería y asíntota",
    tipo: 1,
    puntos: 7,
    traza: "2024MAYAISL01-TZ1-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Un teléfono móvil comienza a cargarse a las 07:00. Mientras se carga, el porcentaje de batería, $P$, en el teléfono se modela mediante la función $P = 100 - 60 \\times a^{-t}$, donde $t$ es el número de horas transcurridas después de las 07:00.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el porcentaje de batería en el teléfono a las 07:00.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>El porcentaje de batería en el teléfono alcanza el $75\\%$ a las 08:00.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el valor de $a$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Dibuje con precisión</strong> la gráfica de $P = 100 - 60 \\times a^{-t}$ en el siguiente par de ejes.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-ejes width="460" height="270" x-min="0" x-max="5.4" y-min="0" y-max="130" x-step="1" y-step="25" x-label="t" y-label="P" grid="major"></tlacuache-ejes>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Indique</strong> una razón matemática por la cual el modelo predice que el porcentaje de batería en el teléfono nunca alcanzará el $100\\%$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="respuesta-box respuesta-pagina-aparte">
        <tlacuache-renglon n="16" color="gray" alto="28"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) En $t = 0$: $P = 100 - 60 \\times a^0 = 100 - 60 = 40\\%$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $75 = 100 - 60 a^{-1} \\Rightarrow \\dfrac{60}{a} = 25 \\Rightarrow a = \\dfrac{60}{25} = 2.4$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) Curva creciente y cóncava hacia abajo que parte de $(0, 40)$, pasa por $(1, 75)$ y se aproxima asintóticamente a $P = 100$ sin cruzarla.</span><span style="font-weight:700; white-space:nowrap;">A1 A1 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(d) $60 \\times 2.4^{-t} > 0$ para todo $t$ (o la recta $P = 100$ es una asíntota horizontal), por lo que $P$ siempre es estrictamente menor que $100$.</span><span style="font-weight:700; white-space:nowrap;">R1 [1]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
