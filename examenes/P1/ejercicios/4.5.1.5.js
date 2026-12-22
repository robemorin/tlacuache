import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.1. Variables aleatorias discretas y valor esperado",
    titulo: "Variable aleatoria discreta, valor esperado y juego justo",
    tipo: 1,
    puntos: 8,
    traza: "2024MAYAISL01-TZ1-12"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Zac recauda fondos para una biblioteca organizando un juego en el que los jugadores hacen girar una aguja. La posición final de la aguja determina un resultado en el que un jugador gana o pierde dinero. Los resultados, junto con sus probabilidades asociadas, se muestran en el siguiente diagrama.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">diagrama no dibujado a escala</div>
        <svg width="420" height="260" viewBox="0 0 420 260" xmlns="http://www.w3.org/2000/svg">
          <!-- Centro (200, 130), Radio 90 -->
          <!-- 40% (144 deg): de 185 deg a 329 deg (arriba-izq a arriba-der) -->
          <!-- En SVG: 0 deg = derecha, sentido horario -->
          <!-- Sector 1 (40%, sombreado): 185° a 329° -->
          <path d="M 200,130 L 110.3,122.2 A 90,90 0 0 1 277.1,83.6 Z" fill="#d1d5db" stroke="#111" stroke-width="1.2"/>
          <!-- Sector 2 (10%, blanco): 329° a 365° (5°) -->
          <path d="M 200,130 L 277.1,83.6 A 90,90 0 0 1 289.7,137.8 Z" fill="#ffffff" stroke="#111" stroke-width="1.2"/>
          <!-- Sector 3 (20%, sombreado): 5° a 77° -->
          <path d="M 200,130 L 289.7,137.8 A 90,90 0 0 1 220.2,217.7 Z" fill="#d1d5db" stroke="#111" stroke-width="1.2"/>
          <!-- Sector 4 (30%, blanco): 77° a 185° -->
          <path d="M 200,130 L 220.2,217.7 A 90,90 0 0 1 110.3,122.2 Z" fill="#ffffff" stroke="#111" stroke-width="1.2"/>

          <!-- Aguja -->
          <line x1="194" y1="150" x2="218" y2="70" stroke="#111" stroke-width="2.5"/>
          <polygon points="222,57 209,73 224,77" fill="#111"/>
          <circle cx="200" cy="130" r="5" fill="#111"/>

          <!-- Etiquetas -->
          <text x="95" y="25" font-family="Arial, Helvetica, sans-serif" font-size="11.5">Gana $5</text>
          <text x="95" y="40" font-family="Arial, Helvetica, sans-serif" font-size="11.5">40% de prob.</text>
          <line x1="148" y1="44" x2="155" y2="54" stroke="#111" stroke-width="0.9"/>

          <text x="305" y="96" font-family="Arial, Helvetica, sans-serif" font-size="11.5">Pierde $8</text>
          <text x="305" y="111" font-family="Arial, Helvetica, sans-serif" font-size="11.5">10% de prob.</text>
          <line x1="286" y1="112" x2="299" y2="108" stroke="#111" stroke-width="0.9"/>

          <text x="292" y="205" font-family="Arial, Helvetica, sans-serif" font-size="11.5">Pierde $5</text>
          <text x="292" y="220" font-family="Arial, Helvetica, sans-serif" font-size="11.5">20% de prob.</text>
          <line x1="268" y1="189" x2="286" y2="201" stroke="#111" stroke-width="0.9"/>

          <text x="45" y="218" font-family="Arial, Helvetica, sans-serif" font-size="11.5">Pierde $10</text>
          <text x="45" y="233" font-family="Arial, Helvetica, sans-serif" font-size="11.5">30% de prob.</text>
          <line x1="138" y1="196" x2="122" y2="210" stroke="#111" stroke-width="0.9"/>
        </svg>
      </div>
      <p>Sea $X$ la cantidad que gana un jugador en este juego.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a)
          <div class="subapartado">(i) <strong>Halle</strong> el valor esperado de $X$.</div>
          <div class="subapartado">(ii) <strong>Interprete</strong> su respuesta del apartado (a)(i).</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <p>Para animar a una persona a seguir jugando este juego, Zac aumenta el premio ganador para la segunda partida que juegue de $\\$5$ a $\\$6$. Por cada partida sucesiva que juegue, el premio ganador continúa aumentando en $\\$1$.</p>
      <p>Emily juega $k$ partidas. La $k$-ésima partida es justa.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b)
          <div class="subapartado">(i) <strong>Halle</strong> el valor de $k$.</div>
          <div class="subapartado">(ii) <strong>Explique</strong> por qué Zac espera recaudar dinero con las partidas que juega Emily.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>
      <div class="respuesta-box respuesta-pagina-aparte">
        <tlacuache-renglon n="16" color="gray" alto="28"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a)(i) $\\text{E}(X) = 5(0.4) + (-8)(0.1) + (-5)(0.2) + (-10)(0.3) = 2 - 0.8 - 1 - 3 = -\\$2.80 \\quad (-2.8)$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a)(ii) En promedio, un jugador espera perder $\\$2.80$ por partida (o Zac espera ganar $\\$2.80$ por partida).</span><span style="font-weight:700; white-space:nowrap;">A1 [3]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b)(i) Premio en la $k$-ésima partida: $5 + (k - 1) = k + 4$. Para que sea justa, $\\text{E}(X_k) = 0$:</span><span style="font-weight:700; white-space:nowrap;">(M1)</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$(k + 4)(0.4) - 4.8 = 0 \\Rightarrow 0.4(k + 4) = 4.8 \\Rightarrow k + 4 = 12 \\Rightarrow k = 8$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b)(ii) En las primeras $7$ partidas el valor esperado para Emily es negativo (pierde dinero en promedio), y en la $8.\\text{ª}$ partida el valor esperado es $0$; por lo tanto, el valor esperado total para Zac es positivo (recauda dinero).</span><span style="font-weight:700; white-space:nowrap;">R1 R1 [5]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
