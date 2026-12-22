import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de árbol y probabilidad condicionada (Moneda y dado)",
    tipo: 1,
    puntos: 7,
    traza: "2023NOVAISL01-TZ2-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Michèle está jugando un juego. Primero debe lanzar una moneda justa que caerá en cara o cruz. Si la moneda cae en cara, gana un premio. Si cae en cruz, tiene otra oportunidad, pero esta vez debe lanzar un dado justo de seis caras y obtener un cinco o un seis para ganar un premio.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Complete</strong> el diagrama de árbol escribiendo las tres probabilidades que faltan.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="380" height="175" viewBox="0 0 380 175" xmlns="http://www.w3.org/2000/svg" style="border:1px solid #94a3b8;padding:4px;">
          <text x="115" y="22" font-family="Arial" font-size="12" font-weight="bold" text-anchor="middle">moneda</text>
          <text x="255" y="22" font-family="Arial" font-size="12" font-weight="bold" text-anchor="middle">dado</text>
          <!-- Primer nivel -->
          <line x1="65" y1="82" x2="145" y2="48" stroke="#111" stroke-width="1.3"/>
          <line x1="65" y1="82" x2="145" y2="116" stroke="#111" stroke-width="1.3"/>
          <text x="153" y="52" font-family="Arial" font-size="12">gana</text>
          <text x="153" y="120" font-family="Arial" font-size="12">no gana</text>
          <!-- 1/2 -->
          <text x="95" y="52" font-family="Georgia" font-size="12" text-anchor="middle">1</text>
          <line x1="88" y1="56" x2="102" y2="56" stroke="#111" stroke-width="1"/>
          <text x="95" y="69" font-family="Georgia" font-size="12" text-anchor="middle">2</text>
          <!-- Espacio en blanco 1 -->
          <line x1="84" y1="115" x2="108" y2="115" stroke="#111" stroke-width="1"/>
          <!-- Segundo nivel -->
          <line x1="205" y1="116" x2="285" y2="82" stroke="#111" stroke-width="1.3"/>
          <line x1="205" y1="116" x2="285" y2="150" stroke="#111" stroke-width="1.3"/>
          <text x="293" y="86" font-family="Arial" font-size="12">gana</text>
          <text x="293" y="154" font-family="Arial" font-size="12">no gana</text>
          <!-- Espacios en blanco 2 y 3 -->
          <line x1="224" y1="86" x2="248" y2="86" stroke="#111" stroke-width="1"/>
          <line x1="224" y1="150" x2="248" y2="150" stroke="#111" stroke-width="1"/>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la probabilidad de que Michèle <strong>no</strong> gane un premio.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) Dado que Michèle ganó un premio, <strong>halle</strong> la probabilidad de que la moneda haya caído en cara.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="10" color="gray" alto="28"></tlacuache-renglon>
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
