import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de árbol y probabilidad condicionada (Dado y moneda)",
    tipo: 1,
    puntos: 7,
    traza: "2023NOVAISL01-TZ1-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Rita está participando en un juego. En el juego, debe lanzar un dado justo de seis caras. Si obtiene un cinco o un seis, gana un premio. Si no, tiene otra oportunidad, pero esta vez debe lanzar una moneda justa que caerá en cara o cruz. Si la moneda cae en cara, entonces Rita gana un premio.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Complete</strong> el diagrama de árbol escribiendo las tres probabilidades que faltan.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="recuadro-respuesta">
        <svg width="340" height="145" viewBox="0 0 340 145" xmlns="http://www.w3.org/2000/svg">
          <text x="115" y="18" font-family="Arial, sans-serif" font-weight="700" font-size="12" text-anchor="middle">dado</text>
          <text x="235" y="18" font-family="Arial, sans-serif" font-weight="700" font-size="12" text-anchor="middle">moneda</text>
          <!-- Primer nivel -->
          <line x1="65" y1="68" x2="145" y2="38" stroke="black" stroke-width="1.3"/>
          <line x1="65" y1="68" x2="145" y2="98" stroke="black" stroke-width="1.3"/>
          <text x="152" y="42" font-family="Arial, sans-serif" font-size="11.5">gana</text>
          <text x="152" y="102" font-family="Arial, sans-serif" font-size="11.5">no gana</text>
          <!-- Espacios en blanco primer nivel -->
          <line x1="88" y1="45" x2="108" y2="45" stroke="black" stroke-width="1.1"/>
          <line x1="88" y1="98" x2="108" y2="98" stroke="black" stroke-width="1.1"/>
          <!-- Segundo nivel -->
          <line x1="205" y1="98" x2="275" y2="68" stroke="black" stroke-width="1.3"/>
          <line x1="205" y1="98" x2="275" y2="128" stroke="black" stroke-width="1.3"/>
          <text x="282" y="72" font-family="Arial, sans-serif" font-size="11.5">gana</text>
          <text x="282" y="132" font-family="Arial, sans-serif" font-size="11.5">no gana</text>
          <!-- 1/2 dado -->
          <text x="235" y="68" font-family="Georgia, serif" font-size="11" text-anchor="middle">1</text>
          <line x1="229" y1="71" x2="241" y2="71" stroke="black" stroke-width="1"/>
          <text x="235" y="82" font-family="Georgia, serif" font-size="11" text-anchor="middle">2</text>
          <!-- Espacio en blanco segundo nivel -->
          <line x1="225" y1="128" x2="245" y2="128" stroke="black" stroke-width="1.1"/>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la probabilidad de que Rita <strong>no</strong> gane un premio.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) Sabiendo que Rita ganó un premio, <strong>halle</strong> la probabilidad de que haya obtenido un cinco o un seis al lanzar el dado.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="11" color="gray" alto="28"></tlacuache-renglon>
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
