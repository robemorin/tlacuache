import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.4. Funciones a trozos",
    titulo: "Modelo a trozos lineal y cuadrático (gancho decorativo)",
    tipo: 1,
    puntos: 9,
    traza: "2023MAYAIHL01-TZ1-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Un gancho decorativo puede modelarse mediante la curva de ecuación $y = f(x)$. La gráfica de $y = f(x)$ se muestra a continuación y consta de un segmento rectilíneo desde $(0, 0)$ hasta $(3, 3)$ y dos secciones formadas por curvas cuadráticas.</p>
    <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
      <svg width="380" height="210" viewBox="0 0 380 210" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 12px;">
        <!-- Ejes: origen en (120, 155), escala x=36 px/u, y=32 px/u -->
        <line x1="25" y1="155" x2="360" y2="155" stroke="#111" stroke-width="1.2"/>
        <polygon points="360,155 353,151 353,159" fill="#111"/>
        <text x="364" y="159" font-style="italic">x</text>
        <line x1="120" y1="198" x2="120" y2="18" stroke="#111" stroke-width="1.2"/>
        <polygon points="120,18 116,25 124,25" fill="#111"/>
        <text x="114" y="13" font-style="italic">y</text>
        <!-- Marcas eje x -->
        <g text-anchor="middle">
          <line x1="48" y1="155" x2="48" y2="160" stroke="#111"/><text x="48" y="174">−2</text>
          <line x1="192" y1="155" x2="192" y2="160" stroke="#111"/><text x="192" y="174">2</text>
          <line x1="264" y1="155" x2="264" y2="160" stroke="#111"/><text x="264" y="174">4</text>
          <line x1="336" y1="155" x2="336" y2="160" stroke="#111"/><text x="336" y="174">6</text>
          <text x="112" y="168">0</text>
        </g>
        <!-- Marcas eje y -->
        <g text-anchor="end">
          <line x1="115" y1="187" x2="120" y2="187" stroke="#111"/><text x="111" y="191">−1</text>
          <line x1="115" y1="91" x2="120" y2="91" stroke="#111"/><text x="111" y="95">2</text>
          <line x1="115" y1="27" x2="120" y2="27" stroke="#111"/><text x="111" y="31">4</text>
        </g>
        <!-- Curva 1: y = 0.5x^2 + x, x in [-2, 0] -> Bezier de (48,155) a (120,155) con control (84, 187) -->
        <path d="M 48,155 Q 84,187 120,155" fill="none" stroke="#111" stroke-width="1.8"/>
        <!-- Segmento: y = x, x in [0, 3] -> (120,155) a (228,59) -->
        <line x1="120" y1="155" x2="228" y2="59" stroke="#111" stroke-width="1.8"/>
        <!-- Curva 2: y = -4/9 x^2 + 11/3 x - 4, x in [3, 6] -> Bezier de (228,59) a (336,91) con control (282, 11) -->
        <path d="M 228,59 Q 282,11 336,91" fill="none" stroke="#111" stroke-width="1.8"/>
        <!-- Puntos destacados -->
        <circle cx="48" cy="155" r="3" fill="#111"/><text x="18" y="146">(−2, 0)</text>
        <circle cx="228" cy="59" r="3" fill="#111"/><text x="190" y="53">(3, 3)</text>
        <circle cx="336" cy="91" r="3" fill="#111"/><text x="342" y="102">(6, 2)</text>
      </svg>
    </div>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(a) &nbsp;<strong>Escriba</strong> la ecuación del segmento rectilíneo para $0 \\le x \\le 3$.</div>
      <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
    </div>
    <p>La curva cuadrática, con extremos $(-2, 0)$ y $(0, 0)$, tiene la misma pendiente en $(0, 0)$ que el segmento rectilíneo.</p>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(b) &nbsp;<strong>Halle</strong> la ecuación de la curva entre $(-2, 0)$ y $(0, 0)$.</div>
      <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
    </div>
    <p>La segunda curva cuadrática, con extremos $(3, 3)$ y $(6, 2)$, tiene la misma pendiente en $(3, 3)$ que el segmento rectilíneo.</p>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(c) &nbsp;<strong>Halle</strong> la ecuación de esta curva.</div>
      <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
    </div>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(d) &nbsp;<strong>Escriba</strong> $f$ como una función definida a trozos.</div>
      <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
    </div>
    <p style="font-family:Arial,sans-serif; font-size:0.88rem; font-weight:700;">(Esta pregunta continúa en la página siguiente)</p>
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
