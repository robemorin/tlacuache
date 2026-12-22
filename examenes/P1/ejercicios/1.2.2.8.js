import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.2. Sucesiones geométricas y sumas parciales",
    titulo: "Progresión geométrica y sumas parciales (Ventas de autos)",
    tipo: 1,
    puntos: 7,
    traza: "2024MAYAISL01-TZ1-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El 1 de enero de 2025, la empresa Faber Car Company lanzará un nuevo automóvil al mercado global. La empresa espera vender $40$ automóviles en enero de 2025. El número de automóviles vendidos cada mes puede modelarse mediante una progresión geométrica con razón $r = 1.1$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) Utilice este modelo para <strong>hallar</strong> el número de automóviles que se venderán en diciembre de 2025.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b) Utilice este modelo para <strong>hallar</strong> el número total de automóviles que se venderán en el año:
          <div class="subapartado">(i) 2025.</div>
          <div class="subapartado">(ii) 2026.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="13" color="gray" alto="28"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $u_{12} = 40 \\times 1.1^{11} = 114.124\\dots \\Rightarrow 114\\text{ automóviles}$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b)(i) $S_{12} = \\dfrac{40(1.1^{12} - 1)}{1.1 - 1} = 855.371\\dots \\Rightarrow 855\\text{ automóviles}$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b)(ii) $S_{24} - S_{12} = \\dfrac{40(1.1^{24} - 1)}{1.1 - 1} - 855.371\\dots = 3539.893\\dots - 855.371\\dots = 2684.52\\dots \\Rightarrow 2680\\text{ (o } 2685\\text{) automóviles}$</span><span style="font-weight:700; white-space:nowrap;">(M1)(M1) A1 [5]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
