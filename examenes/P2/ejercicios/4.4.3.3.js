import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.3. Probabilidad condicionada",
    titulo: "Probabilidad condicionada, sucesos independientes y ecuación",
    tipo: 1,
    puntos: 16,
    traza: "2007MAYMSL02-TZ2-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Dos restaurantes, <em>Center</em> y <em>New</em>, ofrecen rollitos de pescado y ensaladas.</p>
      <p>
        Sea $F$ el suceso <em>un cliente pide un rollito de pescado</em>.<br>
        Sea $S$ el suceso <em>un cliente pide una ensalada</em>.<br>
        Sea $N$ el suceso <em>un cliente no pide ni un rollito de pescado ni una ensalada</em>.
      </p>
      <p>En el restaurante <em>Center</em>, $\\text{P}(F) = 0.31$; $\\text{P}(S) = 0.62$ y $\\text{P}(N) = 0.14$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Compruebe que</strong> $\\text{P}(F \\cap S) = 0.07$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Sabiendo que un cliente ha pedido una ensalada, <strong>halle</strong> la probabilidad de que el cliente también haya pedido un rollito de pescado.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) ¿Son $F$ y $S$ sucesos independientes? <strong>Justifique</strong> su respuesta.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>En el restaurante <em>New</em>, $\\text{P}(N) = 0.14$. Hay el doble de clientes que piden una ensalada que un rollito de pescado. Pedir un rollito de pescado es <strong>independiente</strong> de pedir una ensalada.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> la probabilidad de que alguien pida un rollito de pescado.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[7]</div>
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
