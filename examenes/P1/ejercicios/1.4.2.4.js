import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.4. Aproximación y error",
    seccion: "1.4.2. Porcentaje de error",
    titulo: "Cotas de error y porcentaje de error en sector circular",
    tipo: 1,
    puntos: 8,
    traza: "2022MAYAIHL01-TZ0-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La figura muestra un sector circular ($\\text{OAB}$) de un círculo de centro $\\text{O}$ y radio $r$, tal que $\\text{A}\\widehat{\\text{O}}\\text{B} = \\theta$.</p>

    <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
      <svg width="210" height="145" viewBox="0 0 210 145" xmlns="http://www.w3.org/2000/svg">
        <!-- Centro O(60, 120), B(165, 85), A(95, 20) -->
        <line x1="60" y1="120" x2="165" y2="85" stroke="#111" stroke-width="1.3"/>
        <line x1="60" y1="120" x2="95" y2="20" stroke="#111" stroke-width="1.3"/>
        <path d="M 95,20 A 106 106 0 0 1 165,85" fill="none" stroke="#111" stroke-width="1.3"/>
        <!-- Arco del ángulo theta -->
        <path d="M 70,91 A 31 31 0 0 1 90,110" fill="none" stroke="#111" stroke-width="1.1"/>
        <!-- Etiquetas -->
        <text x="48" y="132" font-family="Georgia, serif" font-size="13">O</text>
        <text x="86" y="16" font-family="Georgia, serif" font-size="13">A</text>
        <text x="169" y="88" font-family="Georgia, serif" font-size="13">B</text>
        <text x="75" y="106" font-family="Georgia, serif" font-style="italic" font-size="13">θ</text>
        <text x="118" y="114" font-family="Georgia, serif" font-style="italic" font-size="13">r</text>
      </svg>
    </div>

    <p>Sam mide el valor de $r$ y obtiene $2\\text{ cm}$; también mide el valor de $\\theta$ y obtiene $30^\\circ$.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(a) <strong>Utilice</strong> las mediciones de Sam para <strong>calcular</strong> el área del sector circular. Dé la respuesta redondeando a cuatro cifras significativas.</div>
      <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
    </div>

    <p>Se descubre que las mediciones que hizo Sam tienen una precisión de una sola cifra significativa.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el límite superior y el límite inferior del área del sector circular.</div>
      <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong>, dando una justificación, el mayor porcentaje de error que se puede cometer al decir que el área del sector circular es igual a la respuesta dada en el apartado (a).</div>
      <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
    </div>

    <div class="respuesta-box">
      <tlacuache-renglon n="10" color="gray" alto="28"></tlacuache-renglon>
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
