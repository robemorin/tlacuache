import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.6. Logaritmos",
    seccion: "2.6.1. Resolución de ecuaciones exponenciales simples",
    titulo: "Función exponencial, inversa logarítmica y ecuación exacta",
    tipo: 1,
    puntos: 12,
    traza: "2024MAYAASL02-TZ1-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner" style="margin-top:0;">SECCIÓN B</div>
    <p class="aviso-hoja-aparte"><strong>${i}.</strong> Conteste <strong>todas</strong> las preguntas en el cuadernillo de respuestas previsto a tal efecto. Comience cada pregunta en una página nueva.</p>

    <div class="max-mark">[Puntuación máxima: 12]</div>
    </div>

    <p>Considere la función definida por $f(x) = \\dfrac{3}{2}\\mathrm{e}^{x-2}$, &nbsp; $0 \\le x \\le 4$.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) &nbsp; <strong>Muestre que</strong> la función inversa viene dada por $f^{-1}(x) = 2 + \\ln\\left(\\dfrac{2x}{3}\\right)$.</div>
      <div class="inciso-puntaje">[3]</div>
    </div>

    <p>Los gráficos de $f$ y $f^{-1}$ se intersecan en dos puntos $P$ y $Q$, tal como se muestra en el siguiente diagrama.</p>

    <div class="diagrama-centro">
      <svg width="260" height="220" viewBox="0 0 260 220" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 13px;">
        <!-- Ejes: origen (45, 185) -->
        <line x1="25" y1="185" x2="235" y2="185" stroke="#111" stroke-width="1.2"/>
        <polyline points="228,181 235,185 228,189" fill="none" stroke="#111" stroke-width="1.2"/>
        <text x="240" y="188" font-style="italic">x</text>

        <line x1="45" y1="205" x2="45" y2="18" stroke="#111" stroke-width="1.2"/>
        <polyline points="41,25 45,18 49,25" fill="none" stroke="#111" stroke-width="1.2"/>
        <text x="41" y="12" font-style="italic">y</text>
        <text x="32" y="199">0</text>

        <!-- Curvas exactas generadas por script -->
        <path id="curva-p7-f" fill="none" stroke="#111" stroke-width="1.5"/>
        <path id="curva-p7-finv" fill="none" stroke="#111" stroke-width="1.5"/>

        <text x="128" y="148" font-style="italic">f</text>
        <text x="82" y="108" font-style="italic">f⁻¹</text>
        <text x="49" y="172">P</text>
        <text x="155" y="96">Q</text>
      </svg>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(b) &nbsp; <strong>Halle</strong> $PQ$.</div>
      <div class="inciso-puntaje">[3]</div>
    </div>

    <p>El gráfico de $f$ se refleja respecto al eje $x$ y luego se traslada paralelamente al eje $y$ en $5$ unidades en dirección positiva para obtener el gráfico de una función $g$.</p>

    <div class="inciso">
      <div class="inciso-texto">(c) &nbsp; <strong>Escriba</strong>:</div>
      <div class="inciso-puntaje"></div>
    </div>
    <div class="inciso subinciso">
      <div class="inciso-texto">(i) &nbsp; una expresión para $g(x)$;</div>
      <div class="inciso-puntaje"></div>
    </div>
    <div class="inciso subinciso">
      <div class="inciso-texto">(ii) &nbsp; el dominio de $g$.</div>
      <div class="inciso-puntaje">[3]</div>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(d) &nbsp; <strong>Resuelva</strong> la ecuación $f(x) = g(x)$. Dé su respuesta en la forma $x = a + \\ln b$, donde $a, b \\in \\mathbb{Q}$.</div>
      <div class="inciso-puntaje">[3]</div>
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
