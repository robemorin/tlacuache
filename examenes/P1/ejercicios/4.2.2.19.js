import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.2. Histogramas y diagramas de caja y bigotes",
    titulo: "Diagramas de caja y bigotes y frecuencia acumulada",
    tipo: 1,
    puntos: 5,
    traza: "2011MAYMSL01-TZ2-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Una científica tiene $100$ peces hembra y $100$ peces macho. Mide sus longitudes al centímetro más cercano. Estas se muestran en los siguientes diagramas de caja y bigotes.</p>

      <div class="diagrama" style="margin: 8px 0;">
        <div style="font-family: Arial, Helvetica, sans-serif; font-size: 0.88rem; font-weight: 700; align-self: flex-start; margin-left: 40px;">Peces hembra</div>
        <tlacuache-cuartil q="[4,6,8,16,24]" lim="0,30,2" d="2" dd="1" dim="110,480" xlabel="Longitud (cm)"></tlacuache-cuartil>
        <div style="font-family: Arial, Helvetica, sans-serif; font-size: 0.88rem; font-weight: 700; align-self: flex-start; margin-left: 40px; margin-top: 4px;">Peces macho</div>
        <tlacuache-cuartil q="[6,9,13,21,27]" lim="0,30,2" d="2" dd="1" dim="110,480" xlabel="Longitud (cm)"></tlacuache-cuartil>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el rango de las longitudes de <strong>todos</strong> los $200$ peces.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) A continuación se muestran cuatro gráficas de frecuencia acumulada.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>

      <div class="grid-2x2">
        <div class="mini-graph">
          <div class="mini-graph-title">Gráfica 1</div>
          <svg width="210" height="145" viewBox="0 0 210 145">
            <line x1="35" y1="120" x2="195" y2="120" stroke="#111" stroke-width="1.3"/>
            <line x1="35" y1="120" x2="35" y2="12" stroke="#111" stroke-width="1.3"/>
            <line x1="55" y1="120" x2="185" y2="18" stroke="#111" stroke-width="1.8"/>
            <text x="115" y="137" text-anchor="middle" font-family="Arial, sans-serif" font-size="10">longitud</text>
            <text x="16" y="66" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" transform="rotate(-90 16 66)">frecuencia acumulada</text>
          </svg>
        </div>
        <div class="mini-graph">
          <div class="mini-graph-title">Gráfica 2</div>
          <svg width="210" height="145" viewBox="0 0 210 145">
            <line x1="35" y1="120" x2="195" y2="120" stroke="#111" stroke-width="1.3"/>
            <line x1="35" y1="120" x2="35" y2="12" stroke="#111" stroke-width="1.3"/>
            <path d="M 55,120 Q 155,115 185,18" fill="none" stroke="#111" stroke-width="1.8"/>
            <text x="115" y="137" text-anchor="middle" font-family="Arial, sans-serif" font-size="10">longitud</text>
            <text x="16" y="66" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" transform="rotate(-90 16 66)">frecuencia acumulada</text>
          </svg>
        </div>
        <div class="mini-graph">
          <div class="mini-graph-title">Gráfica 3</div>
          <svg width="210" height="145" viewBox="0 0 210 145">
            <line x1="35" y1="120" x2="195" y2="120" stroke="#111" stroke-width="1.3"/>
            <line x1="35" y1="120" x2="35" y2="12" stroke="#111" stroke-width="1.3"/>
            <path d="M 55,120 Q 75,45 185,18" fill="none" stroke="#111" stroke-width="1.8"/>
            <text x="115" y="137" text-anchor="middle" font-family="Arial, sans-serif" font-size="10">longitud</text>
            <text x="16" y="66" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" transform="rotate(-90 16 66)">frecuencia acumulada</text>
          </svg>
        </div>
        <div class="mini-graph">
          <div class="mini-graph-title">Gráfica 4</div>
          <svg width="210" height="145" viewBox="0 0 210 145">
            <line x1="35" y1="120" x2="195" y2="120" stroke="#111" stroke-width="1.3"/>
            <line x1="35" y1="120" x2="35" y2="12" stroke="#111" stroke-width="1.3"/>
            <path d="M 55,120 C 110,115 120,30 185,18" fill="none" stroke="#111" stroke-width="1.8"/>
            <text x="115" y="137" text-anchor="middle" font-family="Arial, sans-serif" font-size="10">longitud</text>
            <text x="16" y="66" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" transform="rotate(-90 16 66)">frecuencia acumulada</text>
          </svg>
        </div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><strong>Indique</strong> cuál gráfica es la mejor representación de las longitudes de los peces <strong>hembra</strong>.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="respuesta-box respuesta-pagina-aparte">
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
