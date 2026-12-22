import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.3. Optimización",
    seccion: "5.3.2. Problemas de optimización en contexto",
    titulo: "Optimización del área de un jardín rectangular",
    tipo: 1,
    puntos: 16,
    traza: "2023MAYAISL02-TZ2-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Un parque consta de un jardín rectangular, de área $A\\text{ m}^2$, y un camino de concreto que lo rodea. El parque tiene un área total de $1200\\text{ m}^2$.</p>
      <p>El ancho del camino en los lados norte y sur del parque es de $2\\text{ m}$.</p>
      <p>El ancho del camino en los lados oeste y este del parque es de $1.5\\text{ m}$.</p>
      <p>La longitud del parque (a lo largo de los lados norte y sur) es de $x$ metros, $3 < x < 300$.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">la figura no está dibujada a escala</div>
        <svg width="400" height="190" viewBox="0 0 400 190" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arr2" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#111"/>
            </marker>
          </defs>
          <!-- Cota x -->
          <line x1="40" y1="22" x2="310" y2="22" stroke="#111" stroke-width="1.2" marker-start="url(#arr2)" marker-end="url(#arr2)"/>
          <text x="171" y="16" font-family="Georgia, serif" font-size="13" font-style="italic">x</text>
          <!-- Rectángulo exterior (parque) -->
          <rect x="40" y="32" width="270" height="145" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <!-- Rectángulo interior (jardín) -->
          <rect x="70" y="68" width="210" height="73" fill="#f8fafc" stroke="#111" stroke-width="1.3"/>
          <!-- Etiquetas -->
          <text x="155" y="54" font-family="Arial, Helvetica, sans-serif" font-size="12">camino</text>
          <text x="159" y="109" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="bold">jardín</text>
          <!-- Cota 2 (norte) -->
          <line x1="72" y1="34" x2="72" y2="66" stroke="#111" stroke-width="1.1" marker-start="url(#arr2)" marker-end="url(#arr2)"/>
          <text x="58" y="54" font-family="Georgia, serif" font-size="12">2</text>
          <!-- Cota 1.5 (este) -->
          <line x1="282" y1="138" x2="308" y2="138" stroke="#111" stroke-width="1.1" marker-start="url(#arr2)" marker-end="url(#arr2)"/>
          <text x="286" y="132" font-family="Georgia, serif" font-size="12">1.5</text>
          <!-- Flecha Norte -->
          <text x="342" y="25" font-family="Arial, Helvetica, sans-serif" font-size="12">Norte</text>
          <line x1="358" y1="75" x2="358" y2="34" stroke="#111" stroke-width="1.3" marker-end="url(#arr2)"/>
          <line x1="352" y1="54" x2="364" y2="54" stroke="#111" stroke-width="1.1"/>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) (i) <strong>Escriba</strong> la longitud del jardín en función de $x$.<br>
          <span class="subapartado">(ii) <strong>Halle</strong> una expresión para el ancho del jardín en función de $x$.</span><br>
          <span class="subapartado">(iii) <strong>A partir de lo anterior, muestre que</strong> $A = 1212 - 4x - \\dfrac{3600}{x}$.</span>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> las posibles dimensiones del parque si el área del jardín es de $800\\text{ m}^2$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> una expresión para $\\dfrac{\\text{d}A}{\\text{d}x}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) Utilice su respuesta del apartado (c) para <strong>hallar</strong> el valor de $x$ que maximiza el área del jardín.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Halle</strong> el área máxima posible del jardín.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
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
