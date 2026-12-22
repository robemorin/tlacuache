import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.2. Regla del seno",
    titulo: "Regla del seno, ángulo de elevación, error y volumen de cono",
    tipo: 1,
    puntos: 16,
    traza: "2016MAYStudiesSL02-TZ0-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Un parque infantil, al verlo desde arriba, tiene forma de un cuadrilátero, $ABCD$, donde $AB = 21.8\\text{ m}$ y $CD = 11\\text{ m}$. Se han medido tres de los ángulos internos: el ángulo $ABC = 47^\\circ$, el ángulo $ACB = 63^\\circ$ y el ángulo $CAD = 30^\\circ$. Toda esta información aparece representada en la siguiente figura.</p>

      <div class="diagrama-centro">
        <svg width="440" height="230" viewBox="0 0 440 230" xmlns="http://www.w3.org/2000/svg" font-family="Georgia, serif" font-size="13">
          <text x="360" y="24" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="12">la figura no está</text>
          <text x="360" y="39" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="12">dibujada a escala</text>
          <!-- Cuadrilátero ABCD: D(90,42), C(215,42), A(128,195), B(345,195) -->
          <polygon points="90,42 215,42 345,195 128,195" fill="none" stroke="#111" stroke-width="1.4"/>
          <!-- Diagonal AC -->
          <line x1="128" y1="195" x2="215" y2="42" stroke="#111" stroke-width="1.3"/>
          <!-- Arco ángulo CAD = 30° en A(128,195): AD hacia (-38,-153) ang -103.9°, AC hacia (87,-153) ang -60.4° -->
          <path d="M 119.8,162 A 34,34 0 0 1 144.8,165.4" fill="none" stroke="#111" stroke-width="1"/>
          <text x="132" y="176" text-anchor="middle" font-size="12">30°</text>
          <!-- Arco ángulo ACB = 63° en C(215,42): CA hacia (-87,153) ang 119.6°, CB hacia (130,153) ang 49.6° -->
          <path d="M 200.2,68.1 A 30,30 0 0 0 234.4,64.8" fill="none" stroke="#111" stroke-width="1"/>
          <text x="218" y="61" text-anchor="middle" font-size="12">63°</text>
          <!-- Arco ángulo ABC = 47° en B(345,195): BC hacia (-130,-153) ang -130.4°, BA hacia (-217,0) ang 180° -->
          <path d="M 323.6,169.8 A 33,33 0 0 0 312,195" fill="none" stroke="#111" stroke-width="1"/>
          <text x="328" y="188" text-anchor="middle" font-size="12">47°</text>
          <!-- Etiquetas de vértices -->
          <text x="80" y="38" font-size="14">D</text>
          <text x="218" y="38" font-size="14">C</text>
          <text x="116" y="210" font-size="14">A</text>
          <text x="348" y="210" font-size="14">B</text>
          <!-- Etiquetas de longitudes -->
          <text x="152" y="34" text-anchor="middle">11 m</text>
          <text x="236" y="213" text-anchor="middle">21.8 m</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Calcule</strong> la distancia $AC$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> el ángulo $ADC$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>En $C$ hay un árbol que es perpendicular al suelo. El ángulo de elevación que hay desde $D$ hasta la copa del árbol es igual a $35^\\circ$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Calcule</strong> la altura del árbol.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Chavi estima que la altura del árbol es igual a $6\\text{ m}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Calcule</strong> el porcentaje de error de la estimación de Chavi.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Chavi celebra su cumpleaños con sus amigos en ese parque. Su madre trae una botella de $2\\text{ litros}$ de zumo de naranja para que lo compartan entre todos. También trae vasos de plástico <strong>con forma de cono</strong>.</p>
      <p>Cada vaso tiene una altura vertical de $10\\text{ cm}$ y la parte de arriba del vaso tiene un diámetro de $6\\text{ cm}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Calcule</strong> el volumen de uno de esos vasos de plástico.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) <strong>Calcule</strong> el número máximo de vasos que se pueden llenar completamente con esa botella de $2\\text{ litros}$ de zumo de naranja.</div>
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
