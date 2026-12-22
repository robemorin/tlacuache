import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.1. Ecuaciones cuadráticas",
    titulo: "Modelo cuadrático de trayectoria de pelota y raíces",
    tipo: 1,
    puntos: 9,
    traza: "2023NOVAISL01-TZ2-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Un deportista en un campo atlético horizontal golpea una pelota. La altura de la pelota sobre el campo, en metros, después de ser golpeada puede modelarse mediante una función cuadrática de la forma $f(x) = ax^2 + bx + c$, donde $x$ representa la distancia horizontal, en metros, que la pelota ha recorrido desde el deportista.</p>
      <p>Una cámara especializada rastrea la trayectoria inicial de la pelota tras ser golpeada. La cámara registra que la pelota pasa por los tres puntos $(3, 2.36)$, $(10, 5)$ y $(17, 7.16)$, como se muestra en el <strong>Diagrama 1</strong>.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">el diagrama no está a escala</div>
        <div style="font-family:Arial;font-weight:700;font-size:0.88rem;margin-bottom:2px;">Diagrama 1</div>
        <svg width="380" height="135" viewBox="0 0 380 135" xmlns="http://www.w3.org/2000/svg">
          <line x1="55" y1="115" x2="310" y2="115" stroke="#111" stroke-width="1.2"/>
          <line x1="55" y1="115" x2="55" y2="20" stroke="#111" stroke-width="1.2"/>
          <polyline points="304,111 311,115 304,119" fill="none" stroke="#111" stroke-width="1.2"/>
          <polyline points="51,26 55,19 59,26" fill="none" stroke="#111" stroke-width="1.2"/>
          <text x="55" y="13" font-family="Arial" font-size="11" text-anchor="middle">altura (m)</text>
          <text x="315" y="119" font-family="Arial" font-size="11">distancia (m)</text>
          <text x="45" y="125" font-family="Arial" font-size="10">0</text>
          <!-- Trayectoria -->
          <path d="M 55,107 Q 75,85 100,68" fill="none" stroke="#111" stroke-width="1.6"/>
          <path d="M 100,68 Q 185,15 295,115" fill="none" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>
          <!-- Puntos -->
          <circle cx="64" cy="99" r="3" fill="#111"/><text x="68" y="109" font-family="Arial" font-size="10">(3, 2.36)</text>
          <circle cx="81" cy="83" r="3" fill="#111"/><text x="86" y="92" font-family="Arial" font-size="10">(10, 5)</text>
          <circle cx="99" cy="69" r="3" fill="#111"/><text x="105" y="77" font-family="Arial" font-size="10">(17, 7.16)</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) Utilice las coordenadas $(3, 2.36)$ para <strong>escribir</strong> una ecuación en términos de $a$, $b$ y $c$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Utilice su respuesta del apartado (a) y dos ecuaciones similares para <strong>hallar</strong> la ecuación del modelo cuadrático para la altura de la pelota.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <p>Hay una valla de $4$ metros de altura a $80$ metros del lugar desde donde el deportista golpeó la pelota, como se muestra en el <strong>Diagrama 2</strong>.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">el diagrama no está a escala</div>
        <div style="font-family:Arial;font-weight:700;font-size:0.88rem;margin-bottom:2px;">Diagrama 2</div>
        <svg width="380" height="135" viewBox="0 0 380 135" xmlns="http://www.w3.org/2000/svg">
          <line x1="55" y1="108" x2="310" y2="108" stroke="#111" stroke-width="1.2"/>
          <line x1="55" y1="108" x2="55" y2="20" stroke="#111" stroke-width="1.2"/>
          <polyline points="304,104 311,108 304,112" fill="none" stroke="#111" stroke-width="1.2"/>
          <polyline points="51,26 55,19 59,26" fill="none" stroke="#111" stroke-width="1.2"/>
          <text x="55" y="13" font-family="Arial" font-size="11" text-anchor="middle">altura (m)</text>
          <text x="315" y="112" font-family="Arial" font-size="11">distancia (m)</text>
          <!-- Trayectoria -->
          <path d="M 55,100 Q 75,78 100,61" fill="none" stroke="#111" stroke-width="1.6"/>
          <path d="M 100,61 Q 185,10 295,108" fill="none" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>
          <circle cx="64" cy="92" r="2.8" fill="#111"/>
          <circle cx="81" cy="76" r="2.8" fill="#111"/>
          <circle cx="99" cy="62" r="2.8" fill="#111"/>
          <!-- Valla -->
          <line x1="262" y1="108" x2="262" y2="83" stroke="#111" stroke-width="2"/>
          <rect x="255" y="101" width="7" height="7" fill="none" stroke="#111" stroke-width="0.9"/>
          <text x="242" y="90" font-family="Arial" font-size="10" text-anchor="end">valla</text>
          <text x="268" y="98" font-family="Arial" font-size="10">4 m</text>
          <!-- Cota 80 m -->
          <line x1="55" y1="118" x2="262" y2="118" stroke="#111" stroke-width="0.9"/>
          <polyline points="60,115 55,118 60,121" fill="none" stroke="#111" stroke-width="0.9"/>
          <polyline points="257,115 262,118 257,121" fill="none" stroke="#111" stroke-width="0.9"/>
          <text x="158" y="131" font-family="Arial" font-size="10" text-anchor="middle">80 m</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Muestre que</strong> el modelo predice que la pelota pasará por encima de la valla.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> la distancia horizontal que recorrerá la pelota, desde el deportista hasta que toque el suelo por primera vez, según este modelo.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box respuesta-pagina-aparte">
        <tlacuache-renglon n="18" color="gray" alto="28"></tlacuache-renglon>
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
