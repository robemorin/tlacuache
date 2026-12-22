import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de árbol y probabilidad en concurso de televisión",
    tipo: 1,
    puntos: 15,
    traza: "2018MAYStudiesSL02-TZ1-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Los concursantes de un programa de televisión intentan atravesar tres muros pasando por puertas sin caer en una trampa. Los concursantes eligen las puertas al azar.<br>
      Si evitan una trampa, avanzan al siguiente muro.<br>
      Si un concursante cae en una trampa, sale del juego antes de que juegue el siguiente concursante.<br>
      A los concursantes no se les permite observar a los demás intentar el juego.</p>

      <div class="diagrama-centro">
        <svg width="460" height="230" viewBox="0 0 460 230" xmlns="http://www.w3.org/2000/svg" font-family="Arial, Helvetica, sans-serif" font-size="11">
          <defs>
            <pattern id="doorHatch" width="5" height="5" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="5" stroke="#333" stroke-width="1"/>
            </pattern>
          </defs>
          <!-- Leyenda -->
          <rect x="10" y="30" width="95" height="85" fill="none" stroke="#111" stroke-width="1"/>
          <text x="16" y="45" font-weight="bold">Leyenda:</text>
          <rect x="46" y="52" width="10" height="22" fill="url(#doorHatch)" stroke="#111" stroke-width="1"/>
          <text x="62" y="67">Puerta</text>
          <rect x="16" y="80" width="32" height="28" fill="none" stroke="#111" stroke-width="1"/>
          <line x1="20" y1="84" x2="44" y2="104" stroke="#111" stroke-width="1.2"/>
          <line x1="44" y1="84" x2="20" y2="104" stroke="#111" stroke-width="1.2"/>
          <text x="55" y="98">Trampa</text>

          <!-- Encabezados de muros -->
          <text x="160" y="20" text-anchor="middle" font-weight="bold">Primer muro</text>
          <text x="255" y="20" text-anchor="middle" font-weight="bold">Segundo muro</text>
          <text x="350" y="20" text-anchor="middle" font-weight="bold">Tercer muro</text>

          <!-- Contenedor del campo -->
          <rect x="160" y="28" width="190" height="192" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Segundo muro -->
          <line x1="255" y1="28" x2="255" y2="220" stroke="#111" stroke-width="1.2"/>

          <!-- Primer muro: 4 puertas (1 trampa detrás de la 1ª) -->
          <rect x="150" y="44" width="10" height="22" fill="url(#doorHatch)" stroke="#111" stroke-width="1"/>
          <rect x="150" y="92" width="10" height="22" fill="url(#doorHatch)" stroke="#111" stroke-width="1"/>
          <rect x="150" y="140" width="10" height="22" fill="url(#doorHatch)" stroke="#111" stroke-width="1"/>
          <rect x="150" y="184" width="10" height="22" fill="url(#doorHatch)" stroke="#111" stroke-width="1"/>
          <!-- Trampa 1 -->
          <rect x="160" y="40" width="38" height="30" fill="none" stroke="#111" stroke-width="1"/>
          <line x1="165" y1="44" x2="193" y2="66" stroke="#111" stroke-width="1.2"/>
          <line x1="193" y1="44" x2="165" y2="66" stroke="#111" stroke-width="1.2"/>

          <!-- Segundo muro: 5 puertas (2 trampas: 1ª y 4ª) -->
          <rect x="245" y="36" width="10" height="20" fill="url(#doorHatch)" stroke="#111" stroke-width="1"/>
          <rect x="245" y="74" width="10" height="20" fill="url(#doorHatch)" stroke="#111" stroke-width="1"/>
          <rect x="245" y="112" width="10" height="20" fill="url(#doorHatch)" stroke="#111" stroke-width="1"/>
          <rect x="245" y="150" width="10" height="20" fill="url(#doorHatch)" stroke="#111" stroke-width="1"/>
          <rect x="245" y="188" width="10" height="20" fill="url(#doorHatch)" stroke="#111" stroke-width="1"/>
          <!-- Trampa 2a -->
          <rect x="255" y="32" width="38" height="28" fill="none" stroke="#111" stroke-width="1"/>
          <line x1="260" y1="36" x2="288" y2="56" stroke="#111" stroke-width="1.2"/>
          <line x1="288" y1="36" x2="260" y2="56" stroke="#111" stroke-width="1.2"/>
          <!-- Trampa 2b -->
          <rect x="255" y="146" width="38" height="28" fill="none" stroke="#111" stroke-width="1"/>
          <line x1="260" y1="150" x2="288" y2="170" stroke="#111" stroke-width="1.2"/>
          <line x1="288" y1="150" x2="260" y2="170" stroke="#111" stroke-width="1.2"/>

          <!-- Tercer muro: 6 puertas (3 trampas: 2ª, 4ª y 6ª) -->
          <rect x="340" y="32" width="10" height="18" fill="url(#doorHatch)" stroke="#111" stroke-width="1"/>
          <rect x="340" y="64" width="10" height="18" fill="url(#doorHatch)" stroke="#111" stroke-width="1"/>
          <rect x="340" y="96" width="10" height="18" fill="url(#doorHatch)" stroke="#111" stroke-width="1"/>
          <rect x="340" y="128" width="10" height="18" fill="url(#doorHatch)" stroke="#111" stroke-width="1"/>
          <rect x="340" y="160" width="10" height="18" fill="url(#doorHatch)" stroke="#111" stroke-width="1"/>
          <rect x="340" y="192" width="10" height="18" fill="url(#doorHatch)" stroke="#111" stroke-width="1"/>
          <!-- Trampa 3a -->
          <rect x="350" y="59" width="38" height="28" fill="none" stroke="#111" stroke-width="1"/>
          <line x1="355" y1="63" x2="383" y2="83" stroke="#111" stroke-width="1.2"/>
          <line x1="383" y1="63" x2="355" y2="83" stroke="#111" stroke-width="1.2"/>
          <!-- Trampa 3b -->
          <rect x="350" y="123" width="38" height="28" fill="none" stroke="#111" stroke-width="1"/>
          <line x1="355" y1="127" x2="383" y2="147" stroke="#111" stroke-width="1.2"/>
          <line x1="383" y1="127" x2="355" y2="147" stroke="#111" stroke-width="1.2"/>
          <!-- Trampa 3c -->
          <rect x="350" y="187" width="38" height="28" fill="none" stroke="#111" stroke-width="1"/>
          <line x1="355" y1="191" x2="383" y2="211" stroke="#111" stroke-width="1.2"/>
          <line x1="383" y1="191" x2="355" y2="211" stroke="#111" stroke-width="1.2"/>

          <!-- Flecha entrada / salida -->
          <line x1="115" y1="145" x2="142" y2="145" stroke="#111" stroke-width="1.5"/>
          <polygon points="142,145 135,141 135,149" fill="#111"/>
          <line x1="395" y1="105" x2="422" y2="105" stroke="#111" stroke-width="1.5"/>
          <polygon points="422,105 415,101 415,109" fill="#111"/>
        </svg>
      </div>

      <p>El primer muro tiene cuatro puertas con una trampa detrás de una puerta.</p>
      <p>Ayako es una concursante.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> la probabilidad de que Ayako evite la trampa en este muro.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <p>Natsuko es la segunda concursante.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la probabilidad de que solo una de ellas, Ayako o Natsuko, caiga en una trampa al intentar pasar por una puerta <strong>en el primer muro</strong>.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>El segundo muro tiene cinco puertas con una trampa detrás de dos de las puertas.<br>
      El tercer muro tiene seis puertas con una trampa detrás de tres de las puertas.</p>
      <p>El siguiente diagrama muestra las ramas de un diagrama de árbol de probabilidad para un concursante en el juego.</p>

      <div class="diagrama-centro">
        <svg width="450" height="205" viewBox="0 0 450 205" xmlns="http://www.w3.org/2000/svg" font-family="Arial, Helvetica, sans-serif" font-size="11.5">
          <!-- Encabezados -->
          <text x="95" y="18" text-anchor="middle" font-weight="bold">Primer muro</text>
          <text x="225" y="18" text-anchor="middle" font-weight="bold">Segundo muro</text>
          <text x="355" y="18" text-anchor="middle" font-weight="bold">Tercer muro</text>

          <!-- Nivel 1 -->
          <line x1="30" y1="78" x2="105" y2="48" stroke="#111" stroke-width="1.3"/>
          <line x1="30" y1="78" x2="105" y2="108" stroke="#111" stroke-width="1.3"/>
          <line x1="48" y1="50" x2="72" y2="50" stroke="#111" stroke-width="1"/>
          <line x1="48" y1="104" x2="72" y2="104" stroke="#111" stroke-width="1"/>
          <text x="112" y="47">Cae en</text>
          <text x="112" y="60">trampa</text>
          <text x="112" y="107">Evita</text>
          <text x="112" y="120">trampa</text>

          <!-- Nivel 2 -->
          <line x1="158" y1="112" x2="233" y2="82" stroke="#111" stroke-width="1.3"/>
          <line x1="158" y1="112" x2="233" y2="142" stroke="#111" stroke-width="1.3"/>
          <line x1="176" y1="84" x2="200" y2="84" stroke="#111" stroke-width="1"/>
          <line x1="176" y1="138" x2="200" y2="138" stroke="#111" stroke-width="1"/>
          <text x="240" y="81">Cae en</text>
          <text x="240" y="94">trampa</text>
          <text x="240" y="141">Evita</text>
          <text x="240" y="154">trampa</text>

          <!-- Nivel 3 -->
          <line x1="286" y1="146" x2="361" y2="116" stroke="#111" stroke-width="1.3"/>
          <line x1="286" y1="146" x2="361" y2="176" stroke="#111" stroke-width="1.3"/>
          <line x1="304" y1="118" x2="328" y2="118" stroke="#111" stroke-width="1"/>
          <line x1="304" y1="172" x2="328" y2="172" stroke="#111" stroke-width="1"/>
          <text x="368" y="115">Cae en</text>
          <text x="368" y="128">trampa</text>
          <text x="368" y="175">Evita</text>
          <text x="368" y="188">trampa</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Copie</strong> el diagrama de árbol de probabilidad y <strong>escriba</strong> las probabilidades correspondientes a lo largo de las ramas.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) Se elige un concursante al azar. <strong>Halle</strong> la probabilidad de que este concursante:
          <div class="subapartado">(i) haya caído en una trampa al intentar pasar por una puerta en el segundo muro;</div>
          <div class="subapartado">(ii) haya caído en una trampa.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>

      <p>$120$ concursantes intentaron este juego.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Halle</strong> el número esperado de concursantes que cayeron en una trampa al intentar pasar por una puerta en el tercer muro.</div>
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
