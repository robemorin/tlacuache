import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.1. Geometría de sólidos (3D)",
    seccion: "3.1.1. Área superficial de cuerpos compuestos",
    titulo: "Área superficial de sólido compuesto (cilindro y cono)",
    tipo: 1,
    puntos: 6,
    traza: "2018MAYStudiesSL01-TZ2-15"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Julio está haciendo un estuche de madera en forma de un lápiz grande. El estuche consiste en un cilindro unido a un cono, como se muestra.</p>
      <p>El cilindro tiene un radio de $r\\text{ cm}$ y una altura de $12\\text{ cm}$.</p>
      <p>El cono tiene un radio de la base de $r\\text{ cm}$ y una altura de $10\\text{ cm}$.</p>

      <div class="diagrama-nota">el diagrama no está a escala</div>
      <div class="diagrama-centro">
        <svg width="240" height="290" viewBox="0 0 240 290" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arr-up" markerWidth="7" markerHeight="7" refX="3.5" refY="1" orient="auto">
              <polygon points="0,7 3.5,0 7,7" fill="#111"/>
            </marker>
            <marker id="arr-dn" markerWidth="7" markerHeight="7" refX="3.5" refY="6" orient="auto">
              <polygon points="0,0 7,0 3.5,7" fill="#111"/>
            </marker>
            <marker id="arr-l" markerWidth="7" markerHeight="7" refX="1" refY="3.5" orient="auto">
              <polygon points="7,0 0,3.5 7,7" fill="#111"/>
            </marker>
            <marker id="arr-r" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
              <polygon points="0,0 7,3.5 0,7" fill="#111"/>
            </marker>
          </defs>
          <!-- Cono: vértice (105, 16), base en y=116, rx=45, ry=16 -->
          <line x1="105" y1="16" x2="60" y2="116" stroke="#111" stroke-width="1.3"/>
          <line x1="105" y1="16" x2="150" y2="116" stroke="#111" stroke-width="1.3"/>
          <!-- Elipse unión cono-cilindro -->
          <path d="M 60,116 A 45,16 0 0,0 150,116" fill="none" stroke="#111" stroke-width="1.3"/>
          <path d="M 60,116 A 45,16 0 0,1 150,116" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="5,4"/>
          <!-- Lados del cilindro -->
          <line x1="60" y1="116" x2="60" y2="256" stroke="#111" stroke-width="1.3"/>
          <line x1="150" y1="116" x2="150" y2="256" stroke="#111" stroke-width="1.3"/>
          <!-- Base inferior del cilindro -->
          <path d="M 60,256 A 45,16 0 0,0 150,256" fill="none" stroke="#111" stroke-width="1.3"/>
          <path d="M 60,256 A 45,16 0 0,1 150,256" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="5,4"/>
          <!-- Radio r -->
          <line x1="107" y1="256" x2="148" y2="256" stroke="#111" stroke-width="1.1" marker-start="url(#arr-l)" marker-end="url(#arr-r)"/>
          <text x="128" y="250" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="14">r</text>
          <!-- Cota altura cono (10) -->
          <line x1="175" y1="18" x2="175" y2="114" stroke="#111" stroke-width="1.1" marker-start="url(#arr-up)" marker-end="url(#arr-dn)"/>
          <text x="184" y="70" font-family="Georgia, serif" font-size="14">10</text>
          <!-- Cota altura cilindro (12) -->
          <line x1="175" y1="118" x2="175" y2="254" stroke="#111" stroke-width="1.1" marker-start="url(#arr-up)" marker-end="url(#arr-dn)"/>
          <text x="184" y="190" font-family="Georgia, serif" font-size="14">12</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> una expresión para la generatriz (altura inclinada) del cono <strong>en función de $r$</strong>.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>El área de la superficie externa total del estuche, redondeada a $3$ cifras significativas, es de $570\\text{ cm}^2$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Usando su calculadora de pantalla gráfica, <strong>calcule</strong> el valor de $r$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="respuesta-box respuesta-pagina-aparte">
        <div class="respuesta-label">Trabajo y respuestas:</div>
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
