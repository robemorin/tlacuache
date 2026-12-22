import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.3. Optimización",
    seccion: "5.3.2. Problemas de optimización en contexto",
    titulo: "Optimización del costo de una lata cilíndrica",
    tipo: 1,
    puntos: 15,
    traza: "2018MAYMSL01-TZ2-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Una lata cilíndrica cerrada de radio $r$ centímetros y altura $h$ centímetros tiene un volumen de $20\\pi\\text{ cm}^3$.</p>
    <div class="no-escala">la figura no está dibujada a escala</div>
    <div class="figura-box">
      <svg width="180" height="150" viewBox="0 0 180 150" xmlns="http://www.w3.org/2000/svg">
        <!-- Cilindro -->
        <ellipse cx="95" cy="28" rx="45" ry="13" fill="none" stroke="#111" stroke-width="1.3"/>
        <line x1="50" y1="28" x2="50" y2="122" stroke="#111" stroke-width="1.3"/>
        <line x1="140" y1="28" x2="140" y2="122" stroke="#111" stroke-width="1.3"/>
        <path d="M 50,122 A 45,13 0 0,0 140,122" fill="none" stroke="#111" stroke-width="1.3"/>
        <!-- Radio r -->
        <line x1="95" y1="28" x2="138" y2="28" stroke="#111" stroke-width="1.1"/>
        <text x="112" y="25" font-family="Georgia, serif" font-style="italic" font-size="13">r</text>
        <!-- Altura h -->
        <line x1="36" y1="28" x2="36" y2="122" stroke="#111" stroke-width="1.1"/>
        <text x="24" y="78" font-family="Georgia, serif" font-style="italic" font-size="13">h</text>
      </svg>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(a) <strong>Exprese</strong> $h$ en función de $r$.</div>
      <div class="apartado-pts">[2]</div>
    </div>

    <p>El material para la base y la tapa de la lata cuesta $10$ céntimos por $\\text{cm}^2$ y el material para la superficie lateral curva cuesta $8$ céntimos por $\\text{cm}^2$. El costo total del material, en céntimos, es $C$.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(b) <strong>Muestre que</strong> $C = 20\\pi r^2 + \\dfrac{320\\pi}{r}$.</div>
      <div class="apartado-pts">[4]</div>
    </div>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(c) Sabiendo que existe un valor mínimo para $C$, <strong>halle</strong> este valor mínimo en función de $\\pi$.</div>
      <div class="apartado-pts">[9]</div>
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
