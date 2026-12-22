import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.3. Interpretación de gráficas",
    titulo: "Modelo de distancia entre barcos, gráfica y mínimo",
    tipo: 1,
    puntos: 17,
    traza: "2012MAYMSL02-TZ1-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El siguiente diagrama muestra dos barcos, $\\text{A}$ y $\\text{B}$. Al mediodía, el barco $\\text{A}$ estaba $15\\text{ km}$ directamente al norte del barco $\\text{B}$. El barco $\\text{A}$ se desplazaba hacia el sur a $15\\text{ km h}^{-1}$ y el barco $\\text{B}$ se desplazaba hacia el este a $11\\text{ km h}^{-1}$.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="260" height="210" viewBox="0 0 260 210" xmlns="http://www.w3.org/2000/svg">
          <!-- Cotas de 15 km -->
          <line x1="65" y1="22" x2="65" y2="75" stroke="#111" stroke-width="1.1"/>
          <polyline points="61,28 65,22 69,28" fill="none" stroke="#111" stroke-width="1.1"/>
          <text x="57" y="92" font-family="Georgia, serif" font-size="13" fill="#111">15</text>
          <line x1="65" y1="98" x2="65" y2="142" stroke="#111" stroke-width="1.1"/>
          <polyline points="61,136 65,142 69,136" fill="none" stroke="#111" stroke-width="1.1"/>

          <!-- Punto A y trayectoria hacia el sur -->
          <circle cx="105" cy="22" r="2.8" fill="#111"/>
          <text x="86" y="26" font-family="Georgia, serif" font-size="14" fill="#111">A</text>
          <line x1="105" y1="22" x2="105" y2="85" stroke="#111" stroke-width="1.4"/>
          <polyline points="101,78 105,85 109,78" fill="none" stroke="#111" stroke-width="1.4"/>
          <line x1="105" y1="85" x2="105" y2="195" stroke="#111" stroke-width="1.2" stroke-dasharray="4,4"/>

          <!-- Punto B y trayectoria hacia el este -->
          <circle cx="105" cy="142" r="2.8" fill="#111"/>
          <text x="86" y="146" font-family="Georgia, serif" font-size="14" fill="#111">B</text>
          <line x1="105" y1="142" x2="175" y2="142" stroke="#111" stroke-width="1.4"/>
          <polyline points="168,138 175,142 168,146" fill="none" stroke="#111" stroke-width="1.4"/>
          <line x1="175" y1="142" x2="245" y2="142" stroke="#111" stroke-width="1.2" stroke-dasharray="4,4"/>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp;<strong>Halle</strong> la distancia entre los barcos:</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) &nbsp;a las 13:00;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) &nbsp;a las 14:00.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>

      <p>Sea $s(t)$ la distancia entre los barcos $t$ horas después del mediodía, para $0 \\le t \\le 4$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp;<strong>Muestre que</strong> $s(t) = \\sqrt{346t^2 - 450t + 225}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) &nbsp;<strong>Dibuje aproximadamente</strong> el gráfico de $s(t)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) &nbsp;Debido al mal tiempo, el capitán del barco $\\text{A}$ solo puede ver otro barco si se encuentran a menos de $8\\text{ km}$ de distancia. <strong>Explique</strong> por qué el capitán no puede ver al barco $\\text{B}$ entre el mediodía y las 16:00.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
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
