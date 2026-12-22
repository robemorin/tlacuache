import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de árbol y probabilidad condicionada",
    tipo: 1,
    puntos: 14,
    traza: "2018MAYMSL01-TZ2-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Pablo va al trabajo en coche. La probabilidad de que salga de casa antes de las 07:00 es $\\dfrac{3}{4}$.</p>
    <p>Si sale de casa antes de las 07:00, la probabilidad de que llegue tarde al trabajo es $\\dfrac{1}{8}$.</p>
    <p>Si sale de casa a las 07:00 o más tarde, la probabilidad de que llegue tarde al trabajo es $\\dfrac{5}{8}$.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(a) <strong>Copie y complete</strong> el siguiente diagrama de árbol.</div>
      <div class="apartado-pts">[3]</div>
    </div>

    <div class="figura-box">
      <svg width="360" height="190" viewBox="0 0 360 190" xmlns="http://www.w3.org/2000/svg">
        <!-- Ramas nivel 1 -->
        <line x1="25" y1="95" x2="105" y2="50" stroke="#111" stroke-width="1.3"/>
        <line x1="25" y1="95" x2="105" y2="140" stroke="#111" stroke-width="1.3"/>
        <!-- Etiquetas nivel 1 -->
        <text x="52" y="60" font-family="Georgia, serif" font-size="12">3/4</text>
        <line x1="48" y1="130" x2="72" y2="130" stroke="#111" stroke-width="1.1"/>
        <text x="112" y="47" font-family="Arial, sans-serif" font-size="11">antes de</text>
        <text x="112" y="60" font-family="Arial, sans-serif" font-size="11">las 07:00</text>
        <text x="112" y="137" font-family="Arial, sans-serif" font-size="11">07:00 o</text>
        <text x="112" y="150" font-family="Arial, sans-serif" font-size="11">más tarde</text>
        <!-- Ramas nivel 2 (superior) -->
        <line x1="175" y1="50" x2="255" y2="22" stroke="#111" stroke-width="1.3"/>
        <line x1="175" y1="50" x2="255" y2="78" stroke="#111" stroke-width="1.3"/>
        <line x1="195" y1="28" x2="219" y2="28" stroke="#111" stroke-width="1.1"/>
        <line x1="195" y1="74" x2="219" y2="74" stroke="#111" stroke-width="1.1"/>
        <text x="262" y="26" font-family="Arial, sans-serif" font-size="11">tarde</text>
        <text x="262" y="82" font-family="Arial, sans-serif" font-size="11">no tarde</text>
        <!-- Ramas nivel 2 (inferior) -->
        <line x1="175" y1="140" x2="255" y2="112" stroke="#111" stroke-width="1.3"/>
        <line x1="175" y1="140" x2="255" y2="168" stroke="#111" stroke-width="1.3"/>
        <text x="198" y="118" font-family="Georgia, serif" font-size="12">5/8</text>
        <text x="198" y="170" font-family="Georgia, serif" font-size="12">3/8</text>
        <text x="262" y="116" font-family="Arial, sans-serif" font-size="11">tarde</text>
        <text x="262" y="172" font-family="Arial, sans-serif" font-size="11">no tarde</text>
      </svg>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la probabilidad de que Pablo salga de casa antes de las 07:00 y llegue tarde al trabajo.</div>
      <div class="apartado-pts">[2]</div>
    </div>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> la probabilidad de que Pablo llegue tarde al trabajo.</div>
      <div class="apartado-pts">[3]</div>
    </div>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(d) Sabiendo que Pablo llega tarde al trabajo, <strong>halle</strong> la probabilidad de que haya salido de casa antes de las 07:00.</div>
      <div class="apartado-pts">[3]</div>
    </div>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(e) La próxima semana, Pablo irá al trabajo en coche dos días. <strong>Halle</strong> la probabilidad de que llegue tarde al menos una vez.</div>
      <div class="apartado-pts">[3]</div>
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
