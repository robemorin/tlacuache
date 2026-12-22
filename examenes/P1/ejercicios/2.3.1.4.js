import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.1. Ecuaciones cuadráticas",
    titulo: "Modelo cuadrático de lanzamiento de disco y raíces",
    tipo: 1,
    puntos: 9,
    traza: "2023NOVAISL01-TZ1-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Un atleta en un campo de atletismo horizontal lanza un disco. La altura del disco sobre el campo, en metros, después de ser lanzado puede modelizarse mediante una función cuadrática de la forma $f(x) = ax^2 + bx + c$, donde $x$ representa la distancia horizontal, en metros, que el disco ha recorrido desde el atleta.</p>
      <p>Una cámara especializada registra la trayectoria inicial del disco después de que el atleta lo lanza. La cámara registra que el disco pasa por los tres puntos $(3, 2.82)$, $(6, 4.25)$ y $(9, 5.30)$, como se muestra en el <strong>Diagrama 1</strong>.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">diagrama no dibujado a escala</div>
        <div style="font-family:Arial,sans-serif; font-weight:700; font-size:0.9rem; margin-bottom:2px;">Diagrama 1</div>
        <svg width="380" height="145" viewBox="0 0 380 145" xmlns="http://www.w3.org/2000/svg">
          <!-- Ejes -->
          <line x1="65" y1="125" x2="320" y2="125" stroke="black" stroke-width="1.2"/>
          <polygon points="320,125 313,121 313,129" fill="black"/>
          <line x1="65" y1="125" x2="65" y2="20" stroke="black" stroke-width="1.2"/>
          <polygon points="65,20 61,27 69,27" fill="black"/>
          <text x="324" y="129" font-family="Georgia, serif" font-size="11">distancia (m)</text>
          <text x="60" y="18" font-family="Georgia, serif" font-size="11" text-anchor="end">altura (m)</text>
          <!-- Curva sólida inicial y discontinua -->
          <path d="M 65,112 Q 95,82 125,68" fill="none" stroke="black" stroke-width="1.6"/>
          <path d="M 125,68 Q 210,25 305,125" fill="none" stroke="black" stroke-width="1.3" stroke-dasharray="5,4"/>
          <!-- Puntos -->
          <circle cx="77" cy="100" r="2.6" fill="black"/>
          <text x="83" y="114" font-family="Georgia, serif" font-size="10.5">(3, 2.82)</text>
          <circle cx="96" cy="84" r="2.6" fill="black"/>
          <text x="102" y="96" font-family="Georgia, serif" font-size="10.5">(6, 4.25)</text>
          <circle cx="117" cy="71" r="2.6" fill="black"/>
          <text x="123" y="81" font-family="Georgia, serif" font-size="10.5">(9, 5.30)</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) Utilice las coordenadas $(3, 2.82)$ para <strong>escribir</strong> una ecuación en términos de $a$, $b$ y $c$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Utilice su respuesta al apartado (a) y dos ecuaciones similares para <strong>hallar</strong> la ecuación del modelo cuadrático para la altura del disco.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <p>Hay un muro de $1.8$ metros de altura a $30$ metros de donde el atleta lanzó el disco, como se muestra en el <strong>Diagrama 2</strong>.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">diagrama no dibujado a escala</div>
        <div style="font-family:Arial,sans-serif; font-weight:700; font-size:0.9rem; margin-bottom:2px;">Diagrama 2</div>
        <svg width="380" height="145" viewBox="0 0 380 145" xmlns="http://www.w3.org/2000/svg">
          <line x1="65" y1="120" x2="320" y2="120" stroke="black" stroke-width="1.2"/>
          <polygon points="320,120 313,116 313,124" fill="black"/>
          <line x1="65" y1="120" x2="65" y2="20" stroke="black" stroke-width="1.2"/>
          <polygon points="65,20 61,27 69,27" fill="black"/>
          <text x="324" y="124" font-family="Georgia, serif" font-size="11">distancia (m)</text>
          <text x="60" y="18" font-family="Georgia, serif" font-size="11" text-anchor="end">altura (m)</text>
          <path d="M 65,107 Q 95,77 125,63" fill="none" stroke="black" stroke-width="1.6"/>
          <path d="M 125,63 Q 210,20 305,120" fill="none" stroke="black" stroke-width="1.3" stroke-dasharray="5,4"/>
          <circle cx="77" cy="95" r="2.4" fill="black"/>
          <circle cx="96" cy="79" r="2.4" fill="black"/>
          <circle cx="117" cy="66" r="2.4" fill="black"/>
          <!-- Muro en x=275 -->
          <line x1="275" y1="120" x2="275" y2="96" stroke="black" stroke-width="2.5"/>
          <polyline points="269,120 269,114 275,114" fill="none" stroke="black" stroke-width="1"/>
          <text x="270" y="92" font-family="Georgia, serif" font-size="10.5" text-anchor="end">muro</text>
          <text x="282" y="112" font-family="Georgia, serif" font-size="10.5">1.8 m</text>
          <!-- Cota 30 m -->
          <line x1="65" y1="132" x2="275" y2="132" stroke="black" stroke-width="0.9"/>
          <text x="170" y="143" font-family="Georgia, serif" font-size="10.5" text-anchor="middle">30 m</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Muestre que</strong> el modelo predice que el disco pasará por encima del muro.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> la distancia horizontal que recorrerá el disco desde el atleta hasta que toque el suelo por primera vez, según este modelo.</div>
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
