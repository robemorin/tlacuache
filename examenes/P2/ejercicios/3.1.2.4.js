import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.1. Geometría de sólidos (3D)",
    seccion: "3.1.2. Volumen de cuerpos compuestos (prismas, pirámides, cilindros, conos, esferas)",
    titulo: "Volumen y área superficial de cono y cilindro (Agua de coco)",
    tipo: 1,
    puntos: 15,
    traza: "2019MAYStudiesSL02-TZ0-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        Una fábrica envasa agua de coco en recipientes con forma de cono, donde el radio de la base es de $5.2\\text{ cm}$ y la altura es igual a $13\\text{ cm}$.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el volumen de uno de estos recipientes con forma de cono.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la generatriz de este recipiente con forma de cono.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Muestre que</strong> el área total de la superficie de este recipiente con forma de cono es igual a $314\\text{ cm}^2$, redondeando a tres cifras significativas.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>
        Los diseñadores de la fábrica están investigando si es posible sustituir los recipientes con forma de cono por recipientes con forma de cilindro que tengan el mismo radio y la misma superficie total.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> la altura ($h$) de uno de estos recipientes con forma de cilindro.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <p>
        El director de la fábrica quiere aumentar el volumen de agua de coco que se vende con cada recipiente.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Indique</strong> si debería (o no) sustituir los recipientes con forma de cono por recipientes con forma de cilindro. <strong>Justifique</strong> su respuesta.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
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
